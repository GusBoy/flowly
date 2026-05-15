using Flowly.Server.Auth;
using Flowly.Server.Data;
using Microsoft.EntityFrameworkCore;

namespace Flowly.Server.Services;

public class AppAggregator(EventsReadDbContext events)
{
    public record AppStats(long EventsCount24h, int Users, double DeltaWowPct, int[] Hourly48h);

    public async Task<Dictionary<string, AppStats>> AggregateAsync(
        IEnumerable<AppEntity> apps,
        CancellationToken ct)
    {
        var now = DateTimeOffset.UtcNow;
        var since48h = now.AddHours(-48);
        var since24h = now.AddHours(-24);
        var wowFrom = now.AddDays(-14);
        var wowTo = now.AddDays(-7);

        var tokenByKey = apps.ToDictionary(a => a.Token, a => a.Key);
        var tokens = tokenByKey.Keys.ToList();

        var recent = await events.Events
            .AsNoTracking()
            .Where(e => tokens.Contains(e.ProjectToken) && e.Timestamp >= since48h)
            .Select(e => new { e.ProjectToken, e.UserId, e.Timestamp })
            .ToListAsync(ct);

        var prevWeek = await events.Events
            .AsNoTracking()
            .Where(e => tokens.Contains(e.ProjectToken)
                     && e.Timestamp >= wowFrom && e.Timestamp < wowTo)
            .GroupBy(e => e.ProjectToken)
            .Select(g => new { Token = g.Key, Count = g.LongCount() })
            .ToListAsync(ct);
        var prevWeekDict = prevWeek.ToDictionary(x => x.Token, x => x.Count);

        var result = new Dictionary<string, AppStats>();
        foreach (var (token, key) in tokenByKey)
        {
            var forApp = recent.Where(e => e.ProjectToken == token).ToList();
            var last24h = forApp.Where(e => e.Timestamp >= since24h).ToList();

            var hourly = new int[48];
            foreach (var e in forApp)
            {
                var bucket = (int)Math.Floor((now - e.Timestamp).TotalHours);
                if (bucket >= 0 && bucket < 48) hourly[47 - bucket]++;
            }

            var users = last24h.Select(e => e.UserId).Distinct().Count();
            var thisWeek = (long)last24h.Count * 7;
            var prev = prevWeekDict.TryGetValue(token, out var p) ? p : 0;
            var delta = prev == 0 ? 0.0 : Math.Round((thisWeek - prev) * 100.0 / prev, 1);

            result[key] = new AppStats(last24h.Count, users, delta, hourly);
        }

        return result;
    }
}
