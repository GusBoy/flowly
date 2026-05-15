var builder = DistributedApplication.CreateBuilder(args);

var postgresEvents = builder.AddPostgres("postgres-events").AddDatabase("eventsdb");
var postgresAuth   = builder.AddPostgres("postgres-auth").AddDatabase("authdb");

// Shared secret for Server <-> Ingestion internal calls.
// In production override via Aspire parameter / Key Vault.
const string internalKey = "dev-internal-secret-2026";
const string bootstrapOwnerEmail = "usicov@gmail.com";

// Local JWT signing — Flowly Server issues its own tokens for password + Google auth.
// For prod override via Aspire parameter / Key Vault.
const string jwtKey      = "dev-jwt-secret-please-change-in-production-2026-flowly";
const string jwtIssuer   = "flowly";
const string jwtAudience = "flowly";

// Google OAuth Client ID (web app from Google Cloud Console).
// Leave empty to disable Google sign-in. Backend will return 501 on /auth/google if empty.
const string googleClientId   = "";

var server = builder.AddProject<Projects.Flowly_Server>("flowly-server")
    .WithReference(postgresAuth)
    .WithReference(postgresEvents)
    .WithEnvironment("Internal__Key", internalKey)
    .WithEnvironment("Bootstrap__OwnerEmail", bootstrapOwnerEmail)
    .WithEnvironment("Jwt__Key", jwtKey)
    .WithEnvironment("Jwt__Issuer", jwtIssuer)
    .WithEnvironment("Jwt__Audience", jwtAudience)
    .WithEnvironment("Google__ClientId", googleClientId)
    .WithExternalHttpEndpoints()
    .WaitFor(postgresAuth)
    .WaitFor(postgresEvents);

var ingestion = builder.AddProject<Projects.Flowly_Ingestion>("flowly-ingestion")
    .WithReference(postgresEvents)
    .WithReference(server)
    .WithEnvironment("Internal__Key", internalKey)
    .WithExternalHttpEndpoints()
    .WaitFor(postgresEvents);

// npm frontends only in dev (run mode). In publish mode (azd up) they're skipped
// because executable.v0 resources can't be deployed to Azure Container Apps.
// Deploy frontends separately to Static Web Apps when needed.
if (builder.ExecutionContext.IsRunMode)
{
    var shell = builder.AddNpmApp("flowly-client", "../flowly.client", "dev")
        .WithReference(ingestion)
        .WithReference(server)
        .WithEnvironment("VITE_GOOGLE_CLIENT_ID", googleClientId)
        .WithHttpsEndpoint(port: 56310, env: "DEV_SERVER_PORT")
        .WithExternalHttpEndpoints();

    builder.AddNpmApp("flowly-dashboard", "../flowly.client.dashboard", "dev")
        .WithReference(ingestion)
        .WithReference(server)
        .WithReference(shell)
        .WithEnvironment("VITE_GOOGLE_CLIENT_ID", googleClientId)
        .WithHttpsEndpoint(port: 56311, env: "DEV_SERVER_PORT")
        .WithExternalHttpEndpoints();

    builder.AddNpmApp("flowly-ai-mfe", "../flowly.client.ai", "dev")
        .WithReference(server)
        .WithReference(shell)
        .WithHttpsEndpoint(port: 56312, env: "DEV_SERVER_PORT")
        .WithExternalHttpEndpoints();
}

builder.Build().Run();
