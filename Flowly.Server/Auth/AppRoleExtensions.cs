namespace Flowly.Server.Auth;

public static class AppRoleExtensions
{
    public static IResult? RequireAtLeast(this AppRole? actual, AppRole minimum)
        => actual is { } a && a >= minimum ? null : Results.Forbid();
}
