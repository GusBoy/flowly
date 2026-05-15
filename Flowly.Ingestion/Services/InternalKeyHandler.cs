namespace Flowly.Ingestion.Services;

public class InternalKeyHandler(IConfiguration config) : DelegatingHandler
{
    private const string Header = "X-Internal-Key";

    protected override Task<HttpResponseMessage> SendAsync(
        HttpRequestMessage request, CancellationToken cancellationToken)
    {
        var key = config["Internal:Key"];
        if (!string.IsNullOrEmpty(key))
            request.Headers.TryAddWithoutValidation(Header, key);
        return base.SendAsync(request, cancellationToken);
    }
}
