using System.Text.Json;
using Flowly.Ingestion.Data;
using Flowly.Ingestion.Models;
using Flowly.Ingestion.Services;
using Microsoft.EntityFrameworkCore;

namespace Flowly.Ingestion.Endpoints;

public static class EventEndpoints
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    public static RouteGroupBuilder MapEventEndpoints(this RouteGroupBuilder group)
    {
        group.MapPost("/", Ingest);
        group.MapGet("/live", Live);
        return group;
    }

    private static async Task<IResult> Ingest(
        IngestRequest request,
        IngestionDbContext db,
        EventBroadcaster broadcaster,
        ITokenValidator validator,
        CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(request.ProjectToken))
            return Results.BadRequest("project_token is required");

        if (request.Batch is null || request.Batch.Count == 0)
            return Results.BadRequest("batch must not be empty");

        if (request.Batch.Count > 100)
            return Results.BadRequest("batch size exceeds limit of 100");

        if (!await validator.IsValidAsync(request.ProjectToken, ct))
            return Results.Unauthorized();

        var entities = request.Batch.Select(dto => new EventEntity
        {
            Id = Guid.NewGuid(),
            ProjectToken = request.ProjectToken,
            EventName = dto.EventName,
            UserId = dto.UserId,
            PropertiesJson = dto.Properties is not null
                ? JsonSerializer.Serialize(dto.Properties)
                : null,
            Timestamp = dto.Timestamp ?? DateTimeOffset.UtcNow
        }).ToList();

        db.Events.AddRange(entities);
        await db.SaveChangesAsync(ct);

        foreach (var entity in entities)
            broadcaster.Publish(ToStoredEvent(entity));

        return Results.Accepted();
    }

    private static async Task Live(
        HttpContext context,
        IngestionDbContext db,
        EventBroadcaster broadcaster,
        CancellationToken ct)
    {
        context.Response.Headers.ContentType = "text/event-stream";
        context.Response.Headers.CacheControl = "no-cache";
        context.Response.Headers.Connection = "keep-alive";

        var history = await db.Events
            .OrderByDescending(e => e.Timestamp)
            .Take(50)
            .ToListAsync(ct);

        foreach (var evt in Enumerable.Reverse(history))
        {
            var json = JsonSerializer.Serialize(ToStoredEvent(evt), JsonOptions);
            await context.Response.WriteAsync($"data: {json}\n\n", ct);
        }
        await context.Response.Body.FlushAsync(ct);

        var reader = broadcaster.Subscribe();
        try
        {
            await foreach (var evt in reader.ReadAllAsync(ct))
            {
                var json = JsonSerializer.Serialize(evt, JsonOptions);
                await context.Response.WriteAsync($"data: {json}\n\n", ct);
                await context.Response.Body.FlushAsync(ct);
            }
        }
        catch (OperationCanceledException) { }
        finally
        {
            broadcaster.Unsubscribe(reader);
        }
    }

    private static StoredEvent ToStoredEvent(EventEntity e) => new(
        Id: e.Id,
        ProjectToken: e.ProjectToken,
        EventName: e.EventName,
        UserId: e.UserId,
        Properties: e.PropertiesJson is not null
            ? JsonSerializer.Deserialize<Dictionary<string, object>>(e.PropertiesJson)
            : null,
        Timestamp: e.Timestamp
    );
}
