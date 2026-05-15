namespace Flowly.Server.Auth;

public enum AppRole
{
    Consumer = 0,
    Analyst = 1,
    Admin = 2,
    Owner = 3
}

public class AppMemberEntity
{
    public Guid AppId { get; set; }
    public AppEntity App { get; set; } = null!;

    public string UserId { get; set; } = "";
    public FlowlyUser User { get; set; } = null!;

    public AppRole Role { get; set; }
    public DateTimeOffset AddedAt { get; set; }
}
