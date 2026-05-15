namespace Flowly.Server.Auth;

public class AppEntity
{
    public Guid Id { get; set; }
    public string Key { get; set; } = "";
    public string Name { get; set; } = "";
    public string Token { get; set; } = "";
    public DateTimeOffset CreatedAt { get; set; }
    public DateTimeOffset? TokenRotatedAt { get; set; }

    public List<AppMemberEntity> Members { get; set; } = new();
}
