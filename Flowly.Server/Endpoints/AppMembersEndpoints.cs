using System.Security.Claims;
using Flowly.Server.Auth;
using Flowly.Server.Data;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Flowly.Server.Endpoints;

public static class AppMembersEndpoints
{
    public record AppMemberDto(string UserId, string Email, AppRole Role, DateTimeOffset AddedAt);
    public record AddMemberRequest(string Email, AppRole Role);
    public record UpdateMemberRequest(AppRole Role);

    public static RouteGroupBuilder MapAppMembersEndpoints(this RouteGroupBuilder group)
    {
        group.MapGet("/{key}/members", List).RequireAuthorization();
        group.MapPost("/{key}/members", Add).RequireAuthorization();
        group.MapPatch("/{key}/members/{userId}", Update).RequireAuthorization();
        group.MapDelete("/{key}/members/{userId}", Remove).RequireAuthorization();
        return group;
    }

    private static async Task<IResult> List(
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

        var members = await db.AppMembers
            .Where(m => m.App.Key == key)
            .Select(m => new AppMemberDto(m.UserId, m.User.Email ?? "", m.Role, m.AddedAt))
            .ToListAsync(ct);

        return Results.Ok(members);
    }

    private static async Task<IResult> Add(
        string key,
        AddMemberRequest req,
        ClaimsPrincipal user,
        IAppAccess access,
        AuthDbContext db,
        UserManager<FlowlyUser> userManager,
        CancellationToken ct)
    {
        var userId = user.UserId();
        if (userId is null) return Results.Unauthorized();

        var role = await access.GetEffectiveRoleAsync(userId, key, ct);
        if (role.RequireAtLeast(AppRole.Admin) is { } forbid) return forbid;

        if (string.IsNullOrWhiteSpace(req.Email)) return Results.BadRequest("email is required");

        var app = await db.Apps.FirstOrDefaultAsync(a => a.Key == key, ct);
        if (app is null) return Results.NotFound();

        var target = await userManager.FindByEmailAsync(req.Email.Trim());
        if (target is null) return Results.NotFound("user not found — they must sign in once before being added");

        var existing = await db.AppMembers
            .FirstOrDefaultAsync(m => m.AppId == app.Id && m.UserId == target.Id, ct);
        if (existing is not null) return Results.Conflict("user is already a member");

        var member = new AppMemberEntity
        {
            AppId = app.Id,
            UserId = target.Id,
            Role = req.Role,
            AddedAt = DateTimeOffset.UtcNow,
        };
        db.AppMembers.Add(member);
        await db.SaveChangesAsync(ct);

        return Results.Ok(new AppMemberDto(target.Id, target.Email ?? "", req.Role, member.AddedAt));
    }

    private static async Task<IResult> Update(
        string key,
        string userId,
        UpdateMemberRequest req,
        ClaimsPrincipal user,
        IAppAccess access,
        AuthDbContext db,
        CancellationToken ct)
    {
        var callerId = user.UserId();
        if (callerId is null) return Results.Unauthorized();

        var role = await access.GetEffectiveRoleAsync(callerId, key, ct);
        if (role.RequireAtLeast(AppRole.Admin) is { } forbid) return forbid;

        var member = await db.AppMembers
            .Include(m => m.User)
            .Include(m => m.App)
            .FirstOrDefaultAsync(m => m.App.Key == key && m.UserId == userId, ct);
        if (member is null) return Results.NotFound();

        member.Role = req.Role;
        await db.SaveChangesAsync(ct);

        return Results.Ok(new AppMemberDto(member.UserId, member.User.Email ?? "", member.Role, member.AddedAt));
    }

    private static async Task<IResult> Remove(
        string key,
        string userId,
        ClaimsPrincipal user,
        IAppAccess access,
        AuthDbContext db,
        CancellationToken ct)
    {
        var callerId = user.UserId();
        if (callerId is null) return Results.Unauthorized();

        var role = await access.GetEffectiveRoleAsync(callerId, key, ct);
        if (role.RequireAtLeast(AppRole.Admin) is { } forbid) return forbid;

        var member = await db.AppMembers
            .FirstOrDefaultAsync(m => m.App.Key == key && m.UserId == userId, ct);
        if (member is null) return Results.NotFound();

        db.AppMembers.Remove(member);
        await db.SaveChangesAsync(ct);
        return Results.NoContent();
    }
}
