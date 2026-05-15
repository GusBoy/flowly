using System.Security.Claims;
using Flowly.Server.Auth;
using Flowly.Server.Data;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Flowly.Server.Endpoints;

public static class AdminEndpoints
{
    public record UserDto(string Id, string Email, string GlobalRole, int AppCount);
    public record SetRoleRequest(string Role);

    public static RouteGroupBuilder MapAdminEndpoints(this RouteGroupBuilder group)
    {
        group.MapGet("/users", ListUsers).RequireAuthorization("GlobalAdmin");
        group.MapPatch("/users/{userId}/role", SetRole).RequireAuthorization("GlobalAdmin");
        return group;
    }

    private static async Task<IResult> ListUsers(
        UserManager<FlowlyUser> userManager,
        AuthDbContext db,
        CancellationToken ct)
    {
        var users = await userManager.Users.AsNoTracking().ToListAsync(ct);

        var appCounts = await db.AppMembers
            .GroupBy(m => m.UserId)
            .Select(g => new { UserId = g.Key, Count = g.Count() })
            .ToDictionaryAsync(x => x.UserId, x => x.Count, ct);

        var result = new List<UserDto>(users.Count);
        foreach (var u in users)
        {
            var roles = await userManager.GetRolesAsync(u);
            var globalRole = roles.Contains(RoleNames.Owner) ? RoleNames.Owner
                           : roles.Contains(RoleNames.Admin) ? RoleNames.Admin
                           : RoleNames.Member;
            appCounts.TryGetValue(u.Id, out var count);
            result.Add(new UserDto(u.Id, u.Email ?? "", globalRole, count));
        }

        return Results.Ok(result);
    }

    private static async Task<IResult> SetRole(
        string userId,
        SetRoleRequest req,
        ClaimsPrincipal caller,
        UserManager<FlowlyUser> userManager,
        CancellationToken ct)
    {
        var callerId = caller.UserId();
        if (callerId is null) return Results.Unauthorized();

        if (!RoleNames.All.Contains(req.Role)) return Results.BadRequest("invalid role");

        var callerUser = await userManager.FindByIdAsync(callerId);
        if (callerUser is null) return Results.Unauthorized();
        var callerRoles = await userManager.GetRolesAsync(callerUser);
        var callerIsOwner = callerRoles.Contains(RoleNames.Owner);

        if (req.Role == RoleNames.Owner && !callerIsOwner)
            return Results.Forbid();

        var target = await userManager.FindByIdAsync(userId);
        if (target is null) return Results.NotFound();

        if (target.Id == callerId && callerIsOwner && req.Role != RoleNames.Owner)
            return Results.BadRequest("Owner cannot demote self via this endpoint");

        var currentRoles = await userManager.GetRolesAsync(target);
        await userManager.RemoveFromRolesAsync(target, currentRoles);
        await userManager.AddToRoleAsync(target, req.Role);

        return Results.Ok(new UserDto(target.Id, target.Email ?? "", req.Role, 0));
    }
}
