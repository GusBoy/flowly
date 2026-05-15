namespace Flowly.Ingestion.Models;

public record EventDto(
    string EventName,
    string UserId,
    Dictionary<string, object>? Properties,
    DateTimeOffset? Timestamp
);

public record IngestRequest(
    string ProjectToken,
    IReadOnlyList<EventDto> Batch
);

public record StoredEvent(
    Guid Id,
    string ProjectToken,
    string EventName,
    string UserId,
    Dictionary<string, object>? Properties,
    DateTimeOffset Timestamp
);
