using Microsoft.Extensions.Caching.Memory;

namespace Flowly.Ingestion.Services;

public interface ITokenValidator
{
    Task<bool> IsValidAsync(string token, CancellationToken ct);
}

public class TokenValidator(HttpClient http, IMemoryCache cache, ILogger<TokenValidator> log)
    : ITokenValidator
{
    private static readonly TimeSpan HitTtl  = TimeSpan.FromSeconds(60);
    private static readonly TimeSpan MissTtl = TimeSpan.FromSeconds(10);

    public async Task<bool> IsValidAsync(string token, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(token)) return false;

        if (cache.TryGetValue<bool>(CacheKey(token), out var cached)) return cached;

        bool valid;
        try
        {
            var resp = await http.GetAsync($"/internal/apps/validate?token={Uri.EscapeDataString(token)}", ct);
            valid = resp.IsSuccessStatusCode;
        }
        catch (Exception ex)
        {
            log.LogWarning(ex, "Token validation HTTP call failed; treating as invalid");
            valid = false;
        }

        cache.Set(CacheKey(token), valid, valid ? HitTtl : MissTtl);
        return valid;
    }

    private static string CacheKey(string token) => $"token:{token}";
}
