namespace Flowly.Server.Auth;

public static class RoleNames
{
    public const string Owner = "Owner";
    public const string Admin = "Admin";
    public const string Member = "Member";

    public static readonly string[] All = [Owner, Admin, Member];
}
