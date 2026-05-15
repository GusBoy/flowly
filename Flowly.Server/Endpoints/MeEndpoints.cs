using System.Security.Claims;
using Flowly.Server.Auth;
using Flowly.Server.Data;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Flowly.Server.Endpoints;

public static class MeEndpoints
{
    public record MeDto(string Id, string Email, string GlobalRole, int AppsCount);

    public static RouteGroupBuilder MapMeEndpoints(this RouteGroupBuilder group)
    {
        group.MapGet("/", Get).RequireAuthorization();
        return group;
    }

    private static async Task<IResult> Get(
        ClaimsPrincipal principal,
        UserManager<FlowlyUser> userManager,
        AuthDbContext db,
        CancellationToken ct)
    {
        var userId = principal.UserId();
        if (userId is null) return Results.Unauthorized();

        var user = await userManager.FindByIdAsync(userId);
        if (user is null) return Results.Unauthorized();

        var roles = await userManager.GetRolesAsync(user);
        var globalRole = roles.Contains(RoleNames.Owner) ? RoleNames.Owner
                       : roles.Contains(RoleNames.Admin) ? RoleNames.Admin
                       : RoleNames.Member;

        var appsCount = globalRole == RoleNames.Owner || globalRole == RoleNames.Admin
            ? await db.Apps.CountAsync(ct)
            : await db.AppMembers.CountAsync(m => m.UserId == userId, ct);

        return Results.Ok(new MeDto(user.Id, user.Email ?? "", globalRole, appsCount));
    }
}
