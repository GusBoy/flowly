using Flowly.Server.Data;
using Microsoft.EntityFrameworkCore;

namespace Flowly.Server.Endpoints;

public static class InternalAppsEndpoints
{
    public record ValidateResponse(bool Valid, string Key);

    public static RouteGroupBuilder MapInternalAppsEndpoints(this RouteGroupBuilder group)
    {
        group.MapGet("/apps/validate", Validate);
        return group;
    }

    private static async Task<IResult> Validate(
        string token,
        AuthDbContext db,
        CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(token)) return Results.BadRequest();

        var app = await db.Apps
            .Where(a => a.Token == token)
            .Select(a => new { a.Key })
            .FirstOrDefaultAsync(ct);

        return app is null
            ? Results.NotFound()
            : Results.Ok(new ValidateResponse(true, app.Key));
    }
}
