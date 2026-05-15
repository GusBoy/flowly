namespace Flowly.Server.Services;

public class InternalKeyEndpointFilter(IConfiguration config) : IEndpointFilter
{
    private const string Header = "X-Internal-Key";

    public async ValueTask<object?> InvokeAsync(EndpointFilterInvocationContext context, EndpointFilterDelegate next)
    {
        var expected = config["Internal:Key"];
        var actual = context.HttpContext.Request.Headers[Header].FirstOrDefault();

        if (string.IsNullOrEmpty(expected) || !string.Equals(expected, actual, StringComparison.Ordinal))
            return Results.Unauthorized();

        return await next(context);
    }
}
