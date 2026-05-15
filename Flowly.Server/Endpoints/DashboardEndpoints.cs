using System.Security.Claims;
using Flowly.Server.Auth;
using Flowly.Server.Services;
using Microsoft.AspNetCore.Authorization;

namespace Flowly.Server.Endpoints;

public static class DashboardEndpoints
{
    public record Overview(
        long TotalEventsToday,
        int Dau,
        double DauDeltaPct,
        double Conversion,
        double RetentionD30,
        int[] Trend14d,
        string AiTake);

    public record AppRow(
        string Key,
        string Name,
        long EventsCount24h,
        int Users,
        double DeltaWowPct,
        int[] Hourly48h);

    public record FunnelStep(string Label, int Value, int Pct);

    public record Cliff(int FromIndex, int ToIndex, int LostUsers, string Analysis);

    public record FunnelResponse(FunnelStep[] Steps, Cliff Cliff, int OverallPct, double OverallDeltaPp);

    public record AskRequest(string Question);

    public record ChartBar(int Value, string? Unit);

    public record EmbeddedChart(string Type, string Title, ChartBar[] Data);

    public record AskResponse(string Answer, EmbeddedChart? EmbeddedChart, string[] Suggestions);

    public static RouteGroupBuilder MapDashboardEndpoints(this RouteGroupBuilder group)
    {
        group.MapGet("/dashboard/overview", GetOverview).RequireAuthorization();
        group.MapGet("/dashboard/apps", GetApps).RequireAuthorization();
        group.MapGet("/dashboard/funnel", GetFunnel).RequireAuthorization();
        group.MapPost("/ask", PostAsk).RequireAuthorization();
        return group;
    }

    private static IResult GetOverview() => Results.Ok(new Overview(
        TotalEventsToday: 2_400_000,
        Dau: 12_847,
        DauDeltaPct: 8.2,
        Conversion: 0.067,
        RetentionD30: 0.11,
        Trend14d: [52, 56, 58, 60, 54, 62, 68, 66, 70, 72, 68, 74, 78, 82],
        AiTake:
            "iPhone converts <b style='background:#ffd43b;padding:0 4px'>2.3×</b> better than iPad — " +
            "but only on 90s+ sessions. Intent, not device."
    ));

    private static async Task<IResult> GetApps(
        ClaimsPrincipal user,
        IAppAccess access,
        AppAggregator aggregator,
        CancellationToken ct)
    {
        var userId = user.UserId();
        if (userId is null) return Results.Unauthorized();

        var apps = await access.ListAccessibleAppsAsync(userId, ct);
        if (apps.Count == 0) return Results.Ok(Array.Empty<AppRow>());

        var stats = await aggregator.AggregateAsync(apps, ct);

        var rows = apps.Select(a =>
        {
            var s = stats.TryGetValue(a.Key, out var v) ? v : new AppAggregator.AppStats(0, 0, 0, new int[48]);
            return new AppRow(a.Key, a.Name, s.EventsCount24h, s.Users, s.DeltaWowPct, s.Hourly48h);
        }).ToArray();

        return Results.Ok(rows);
    }

    private static IResult GetFunnel() => Results.Ok(new FunnelResponse(
        Steps:
        [
            new("INSTALL",       12_847, 100),
            new("ACCOUNT",        9_505,  74),
            new("FIRST VIDEO",    6_167,  48),
            new("FIRST EXPORT",   4_111,  32),
            new("SUBSCRIBED",     2_312,  18),
        ],
        Cliff: new Cliff(
            FromIndex: 2,
            ToIndex:   3,
            LostUsers: 2_056,
            Analysis:
                "2,056 users watched a video but never exported. AI traced 164 cases to a codec-missing error " +
                "on macOS 14.3. Fix that bug and we recover an estimated " +
                "<b style='background:#ffd43b;padding:0 4px'>+3pp conversion</b>."
        ),
        OverallPct: 18,
        OverallDeltaPp: -2.1
    ));

    private static IResult PostAsk(AskRequest request)
    {
        // Stub: echoes the question, returns a canned bar chart and follow-up suggestions.
        // Real implementation lives in flowly-ai (Python/LangChain) — see PRD §5.3.
        var q = request.Question?.Trim() ?? "";

        return Results.Ok(new AskResponse(
            Answer:
                $"<b>You asked:</b> {System.Net.WebUtility.HtmlEncode(q)}<br/>" +
                "Real analytics live in <i>flowly-ai</i> (not wired up yet). Here is a sample shape so the UI is exercised.",
            EmbeddedChart: new EmbeddedChart(
                Type: "bars",
                Title: "SAMPLE · LAST 4 BUCKETS",
                Data:
                [
                    new ChartBar(69, "%"),
                    new ChartBar(64, "%"),
                    new ChartBar(58, "%"),
                    new ChartBar(52, "%"),
                ]
            ),
            Suggestions: ["compare by device", "split by country"]
        ));
    }
}
