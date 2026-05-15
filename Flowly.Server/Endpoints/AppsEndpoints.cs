using System.Security.Claims;
using System.Security.Cryptography;
using System.Text.RegularExpressions;
using Flowly.Server.Auth;
using Flowly.Server.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Flowly.Server.Endpoints;

public static partial class AppsEndpoints
{
    public record AppDto(string Key, string Name, DateTimeOffset CreatedAt, string TokenLastFour, AppRole MyRole);
    public record AppWithTokenDto(string Key, string Name, DateTimeOffset CreatedAt, string TokenLastFour, AppRole MyRole, string Token);
    public record CreateAppRequest(string Key, string Name);
    public record UpdateAppRequest(string Name);

    [GeneratedRegex("^[a-z][a-z0-9_]{1,31}$")]
    private static partial Regex KeyRegex();

    public static RouteGroupBuilder MapAppsEndpoints(this RouteGroupBuilder group)
    {
        group.MapGet("/", List).RequireAuthorization();
        group.MapPost("/", Create).RequireAuthorization();
        group.MapGet("/{key}", Get).RequireAuthorization();
        group.MapPatch("/{key}", Update).RequireAuthorization();
        group.MapDelete("/{key}", Delete).RequireAuthorization();
        group.MapPost("/{key}/rotate-token", RotateToken).RequireAuthorization();
        return group;
    }

    private static async Task<IResult> List(
        ClaimsPrincipal user,
        IAppAccess access,
        AuthDbContext db,
        CancellationToken ct)
    {
        var userId = user.UserId();
        if (userId is null) return Results.Unauthorized();

        var apps = await access.ListAccessibleAppsAsync(userId, ct);

        var dtos = new List<AppDto>(apps.Count);
        foreach (var a in apps)
        {
            var role = await access.GetEffectiveRoleAsync(userId, a.Key, ct) ?? AppRole.Consumer;
            dtos.Add(ToDto(a, role));
        }
        return Results.Ok(dtos);
    }

    private static async Task<IResult> Create(
        CreateAppRequest req,
        ClaimsPrincipal user,
        AuthDbContext db,
        CancellationToken ct)
    {
        var userId = user.UserId();
        if (userId is null) return Results.Unauthorized();

        if (string.IsNullOrWhiteSpace(req.Name)) return Results.BadRequest("name is required");
        if (!KeyRegex().IsMatch(req.Key)) return Results.BadRequest("key must match ^[a-z][a-z0-9_]{1,31}$");
        if (await db.Apps.AnyAsync(a => a.Key == req.Key, ct)) return Results.Conflict("key already in use");

        var app = new AppEntity
        {
            Id = Guid.NewGuid(),
            Key = req.Key,
            Name = req.Name.Trim(),
            Token = GenerateToken(),
            CreatedAt = DateTimeOffset.UtcNow,
            Members =
            {
                new AppMemberEntity
                {
                    UserId = userId,
                    Role = AppRole.Owner,
                    AddedAt = DateTimeOffset.UtcNow,
                }
            },
        };
        db.Apps.Add(app);
        await db.SaveChangesAsync(ct);

        return Results.Ok(ToDtoWithToken(app, AppRole.Owner));
    }

    private static async Task<IResult> Get(
        string key,
        ClaimsPrincipal user,
        IAppAccess access,
        AuthDbContext db,
        CancellationToken ct)
    {
        var userId = user.UserId();
        if (userId is null) return Results.Unauthorized();

        var role = await access.GetEffectiveRoleAsync(userId, key, ct);
        if (role.RequireAtLeast(AppRole.Consumer) is { } forbid) return forbid;

        var app = await db.Apps.FirstOrDefaultAsync(a => a.Key == key, ct);
        if (app is null) return Results.NotFound();

        return Results.Ok(ToDto(app, role!.Value));
    }

    private static async Task<IResult> Update(
        string key,
        UpdateAppRequest req,
        ClaimsPrincipal user,
        IAppAccess access,
        AuthDbContext db,
        CancellationToken ct)
    {
        var userId = user.UserId();
        if (userId is null) return Results.Unauthorized();

        var role = await access.GetEffectiveRoleAsync(userId, key, ct);
        if (role.RequireAtLeast(AppRole.Admin) is { } forbid) return forbid;

        var app = await db.Apps.FirstOrDefaultAsync(a => a.Key == key, ct);
        if (app is null) return Results.NotFound();

        if (string.IsNullOrWhiteSpace(req.Name)) return Results.BadRequest("name is required");
        app.Name = req.Name.Trim();
        await db.SaveChangesAsync(ct);

        return Results.Ok(ToDto(app, role!.Value));
    }

    private static async Task<IResult> Delete(
        string key,
        ClaimsPrincipal user,
        IAppAccess access,
        AuthDbContext db,
        CancellationToken ct)
    {
        var userId = user.UserId();
        if (userId is null) return Results.Unauthorized();

        var role = await access.GetEffectiveRoleAsync(userId, key, ct);
        if (role.RequireAtLeast(AppRole.Owner) is { } forbid) return forbid;

        var app = await db.Apps.FirstOrDefaultAsync(a => a.Key == key, ct);
        if (app is null) return Results.NotFound();

        db.Apps.Remove(app);
        await db.SaveChangesAsync(ct);
        return Results.NoContent();
    }

    private static async Task<IResult> RotateToken(
        string key,
        ClaimsPrincipal user,
        IAppAccess access,
        AuthDbContext db,
        CancellationToken ct)
    {
        var userId = user.UserId();
        if (userId is null) return Results.Unauthorized();

        var role = await access.GetEffectiveRoleAsync(userId, key, ct);
        if (role.RequireAtLeast(AppRole.Admin) is { } forbid) return forbid;

        var app = await db.Apps.FirstOrDefaultAsync(a => a.Key == key, ct);
        if (app is null) return Results.NotFound();

        app.Token = GenerateToken();
        app.TokenRotatedAt = DateTimeOffset.UtcNow;
        await db.SaveChangesAsync(ct);

        return Results.Ok(ToDtoWithToken(app, role!.Value));
    }

    private static AppDto ToDto(AppEntity a, AppRole role)
        => new(a.Key, a.Name, a.CreatedAt, LastFour(a.Token), role);

    private static AppWithTokenDto ToDtoWithToken(AppEntity a, AppRole role)
        => new(a.Key, a.Name, a.CreatedAt, LastFour(a.Token), role, a.Token);

    private static string LastFour(string token) =>
        token.Length <= 4 ? token : token[^4..];

    public static string GenerateToken()
    {
        var bytes = new byte[32];
        RandomNumberGenerator.Fill(bytes);
        var b64 = Convert.ToBase64String(bytes).Replace('/', '_').Replace('+', '-').TrimEnd('=');
        return "flw_" + b64;
    }
}
