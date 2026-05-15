namespace Flowly.Server.Auth;

public interface IAppAccess
{
    Task<AppRole?> GetEffectiveRoleAsync(string userId, string appKey, CancellationToken ct);

    Task<List<AppEntity>> ListAccessibleAppsAsync(string userId, CancellationToken ct);

    Task<bool> IsGlobalAdminAsync(string userId);
}
