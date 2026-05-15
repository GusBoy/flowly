namespace Flowly.Ingestion.Data;

public class EventEntity
{
    public Guid Id { get; set; }
    public string ProjectToken { get; set; } = "";
    public string EventName { get; set; } = "";
    public string UserId { get; set; } = "";
    public string? PropertiesJson { get; set; }
    public DateTimeOffset Timestamp { get; set; }
}
