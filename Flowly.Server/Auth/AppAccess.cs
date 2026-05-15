using Flowly.Server.Data;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Flowly.Server.Auth;

public class AppAccess(AuthDbContext db, UserManager<FlowlyUser> userManager) : IAppAccess
{
    public async Task<AppRole?> GetEffectiveRoleAsync(string userId, string appKey, CancellationToken ct)
    {
        var user = await userManager.FindByIdAsync(userId);
        if (user is null) return null;

        var roles = await userManager.GetRolesAsync(user);
        if (roles.Contains(RoleNames.Owner)) return AppRole.Owner;
        if (roles.Contains(RoleNames.Admin)) return AppRole.Admin;

        return await db.AppMembers
            .Where(m => m.UserId == userId && m.App.Key == appKey)
            .Select(m => (AppRole?)m.Role)
            .FirstOrDefaultAsync(ct);
    }

    public async Task<List<AppEntity>> ListAccessibleAppsAsync(string userId, CancellationToken ct)
    {
        var user = await userManager.FindByIdAsync(userId);
        if (user is null) return new();

        var roles = await userManager.GetRolesAsync(user);
        if (roles.Contains(RoleNames.Owner) || roles.Contains(RoleNames.Admin))
            return await db.Apps.OrderByDescending(a => a.CreatedAt).ToListAsync(ct);

        return await db.Apps
            .Where(a => a.Members.Any(m => m.UserId == userId))
            .OrderByDescending(a => a.CreatedAt)
            .ToListAsync(ct);
    }

    public async Task<bool> IsGlobalAdminAsync(string userId)
    {
        var user = await userManager.FindByIdAsync(userId);
        if (user is null) return false;
        var roles = await userManager.GetRolesAsync(user);
        return roles.Contains(RoleNames.Owner) || roles.Contains(RoleNames.Admin);
    }
}
