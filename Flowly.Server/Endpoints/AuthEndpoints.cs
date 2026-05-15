using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Flowly.Server.Auth;
using Google.Apis.Auth;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;

namespace Flowly.Server.Endpoints;

public static class AuthEndpoints
{
    public record AuthRequest(string Email, string Password);
    public record GoogleAuthRequest(string IdToken);
    public record AuthResponse(string Token, string Email);

    public static RouteGroupBuilder MapAuthEndpoints(this RouteGroupBuilder group)
    {
        group.MapPost("/register", Register);
        group.MapPost("/login", Login);
        group.MapPost("/google", GoogleAuth);
        return group;
    }

    private static async Task<IResult> Register(
        AuthRequest request,
        UserManager<FlowlyUser> userManager,
        IConfiguration config)
    {
        if (string.IsNullOrWhiteSpace(request.Email)) return Results.BadRequest("email required");
        if (string.IsNullOrEmpty(request.Password) || request.Password.Length < 6)
            return Results.BadRequest("password must be at least 6 chars");

        var email = request.Email.Trim().ToLowerInvariant();

        var existing = await userManager.FindByEmailAsync(email);
        if (existing is not null) return Results.BadRequest("email already in use");

        var user = new FlowlyUser
        {
            Id = Guid.NewGuid().ToString("N"),
            Email = email,
            UserName = email,
            EmailConfirmed = true,
        };

        var result = await userManager.CreateAsync(user, request.Password);
        if (!result.Succeeded)
            return Results.BadRequest(result.Errors.Select(e => e.Description));

        await AssignInitialRole(user, email, config, userManager);

        var roles = await userManager.GetRolesAsync(user);
        return Results.Ok(new AuthResponse(IssueToken(user, roles, config), email));
    }

    private static async Task<IResult> Login(
        AuthRequest request,
        UserManager<FlowlyUser> userManager,
        IConfiguration config)
    {
        if (string.IsNullOrWhiteSpace(request.Email)) return Results.BadRequest("email required");
        var email = request.Email.Trim().ToLowerInvariant();

        var user = await userManager.FindByEmailAsync(email);
        if (user is null) return Results.Unauthorized();

        if (!await userManager.CheckPasswordAsync(user, request.Password))
            return Results.Unauthorized();

        var roles = await userManager.GetRolesAsync(user);
        return Results.Ok(new AuthResponse(IssueToken(user, roles, config), email));
    }

    private static async Task<IResult> GoogleAuth(
        GoogleAuthRequest request,
        UserManager<FlowlyUser> userManager,
        IConfiguration config)
    {
        var googleClientId = config["Google:ClientId"];
        if (string.IsNullOrEmpty(googleClientId))
            return Results.StatusCode(StatusCodes.Status501NotImplemented);
        if (string.IsNullOrWhiteSpace(request.IdToken))
            return Results.BadRequest("idToken required");

        GoogleJsonWebSignature.Payload payload;
        try
        {
            payload = await GoogleJsonWebSignature.ValidateAsync(request.IdToken,
                new GoogleJsonWebSignature.ValidationSettings
                {
                    Audience = new[] { googleClientId }
                });
        }
        catch (InvalidJwtException)
        {
            return Results.Unauthorized();
        }

        if (!payload.EmailVerified) return Results.Unauthorized();
        var email = payload.Email.Trim().ToLowerInvariant();

        var user = await userManager.FindByEmailAsync(email);
        if (user is null)
        {
            user = new FlowlyUser
            {
                Id = Guid.NewGuid().ToString("N"),
                Email = email,
                UserName = email,
                EmailConfirmed = true,
            };
            var create = await userManager.CreateAsync(user);
            if (!create.Succeeded)
                return Results.BadRequest(create.Errors.Select(e => e.Description));

            await AssignInitialRole(user, email, config, userManager);
        }

        var roles = await userManager.GetRolesAsync(user);
        return Results.Ok(new AuthResponse(IssueToken(user, roles, config), email));
    }

    private static async Task AssignInitialRole(
        FlowlyUser user, string email, IConfiguration config, UserManager<FlowlyUser> userManager)
    {
        var bootstrapEmail = config["Bootstrap:OwnerEmail"]?.ToLowerInvariant();
        var role = !string.IsNullOrWhiteSpace(bootstrapEmail) && email == bootstrapEmail
            ? RoleNames.Owner
            : RoleNames.Member;
        await userManager.AddToRoleAsync(user, role);
    }

    private static string IssueToken(FlowlyUser user, IList<string> roles, IConfiguration config)
    {
        var keyString = config["Jwt:Key"]
            ?? throw new InvalidOperationException("Jwt:Key not configured");
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(keyString));

        var claims = new List<Claim>
        {
            new(ClaimTypes.NameIdentifier, user.Id),
            new(ClaimTypes.Email, user.Email!),
            new(ClaimTypes.Name, user.Email!),
        };
        foreach (var role in roles)
            claims.Add(new Claim(ClaimTypes.Role, role));

        var token = new JwtSecurityToken(
            issuer: config["Jwt:Issuer"],
            audience: config["Jwt:Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddDays(7),
            signingCredentials: new SigningCredentials(key, SecurityAlgorithms.HmacSha256));

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
