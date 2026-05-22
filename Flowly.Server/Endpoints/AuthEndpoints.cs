using System.Security.Claims;
using Flowly.Server.Auth;
using Microsoft.AspNetCore.Identity;

namespace Flowly.Server.Endpoints;

public static class AuthEndpoints
{
    public record SyncResponse(string UserId, string Email, string GlobalRole);

    public static RouteGroupBuilder MapAuthEndpoints(this RouteGroupBuilder group)
    {
        group.MapPost("/sync", Sync).RequireAuthorization();
        return group;
    }

    // Called by the frontend once after MSAL loginPopup completes.
    // Upserts the FlowlyUser row keyed by the Entra OID and assigns the
    // bootstrap Owner role on first sign-in if the email matches.
    private static async Task<IResult> Sync(
        ClaimsPrincipal principal,
        UserManager<FlowlyUser> userManager,
        IConfiguration config)
    {
        var oid = principal.FindFirstValue("oid")
                  ?? principal.FindFirstValue(
                      "http://schemas.microsoft.com/identity/claims/objectidentifier");
        if (string.IsNullOrWhiteSpace(oid))
            return Results.Unauthorized();

        var email = principal.Email()?.Trim().ToLowerInvariant();

        var user = await userManager.FindByIdAsync(oid);

        if (user is null)
        {
            // Fallback: look up by email for accounts that pre-date Entra migration
            if (email is not null)
                user = await userManager.FindByEmailAsync(email);

            if (user is null)
            {
                user = new FlowlyUser
                {
                    Id             = oid,
                    UserName       = email ?? oid,
                    Email          = email,
                    EmailConfirmed = true,
                    EntraObjectId  = oid,
                };
                var create = await userManager.CreateAsync(user);
                if (!create.Succeeded)
                    return Results.Problem(string.Join("; ", create.Errors.Select(e => e.Description)));

                await AssignInitialRole(user, email, config, userManager);
            }
            else
            {
                user.EntraObjectId = oid;
                await userManager.UpdateAsync(user);
            }
        }

        var roles = await userManager.GetRolesAsync(user);
        var globalRole = roles.Contains(RoleNames.Owner) ? RoleNames.Owner
                       : roles.Contains(RoleNames.Admin) ? RoleNames.Admin
                       : RoleNames.Member;

        return Results.Ok(new SyncResponse(user.Id, user.Email ?? "", globalRole));
    }

    private static async Task AssignInitialRole(
        FlowlyUser user, string? email, IConfiguration config, UserManager<FlowlyUser> userManager)
    {
        var bootstrapEmail = config["Bootstrap:OwnerEmail"]?.ToLowerInvariant();
        var role = !string.IsNullOrWhiteSpace(bootstrapEmail) && email == bootstrapEmail
            ? RoleNames.Owner
            : RoleNames.Member;
        await userManager.AddToRoleAsync(user, role);
    }
}
