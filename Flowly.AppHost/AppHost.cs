var builder = DistributedApplication.CreateBuilder(args);

// Events DB uses TimescaleDB image (PostgreSQL 17 base) which bundles
// TimescaleDB + pgvector + pgvectorscale extensions. The CREATE EXTENSION
// calls are issued inside an EF migration so they target the eventsdb
// (not the default 'postgres' DB) and run idempotently.
var postgresEvents = builder.AddPostgres("postgres-events")
    .WithImage("timescale/timescaledb-ha", "pg17")
    .WithDataVolume()
    .AddDatabase("eventsdb");
var postgresAuth = builder.AddPostgres("postgres-auth").AddDatabase("authdb");

// Shared secret for Server <-> Ingestion internal calls.
// In production override via Aspire parameter / Key Vault.
const string internalKey         = "dev-internal-secret-2026";
const string bootstrapOwnerEmail = "usicov@gmail.com";

// Azure Entra External ID parameters.
// Leave all empty to run in DevAuthHandler mode (no Azure required in local dev).
// Fill in after completing Azure Portal setup (see PRD Часть 8 — Prerequisites).
const string entraTenantId        = "6260db7b-8408-4f10-beec-c0fb1d6b5779";
const string entraApiClientId     = "0bfbd750-c733-43b5-b39b-7e2c8b67a77f";
const string entraSpaClientId     = "4d96c219-0b43-45aa-afda-7dff54d8538c";
const string entraAuthorityDomain = "flowlydev.ciamlogin.com";
const string entraApiScope        = "api://0bfbd750-c733-43b5-b39b-7e2c8b67a77f/Flowly.Access";

var server = builder.AddProject<Projects.Flowly_Server>("flowly-server")
    .WithReference(postgresAuth)
    .WithReference(postgresEvents)
    .WithEnvironment("Internal__Key", internalKey)
    .WithEnvironment("Bootstrap__OwnerEmail", bootstrapOwnerEmail)
    // AzureAd section — read by Microsoft.Identity.Web on the server
    // Double-underscore maps to AzureAd:TenantId etc. in ASP.NET config
    .WithEnvironment("AzureAd__TenantId",  entraTenantId)
    .WithEnvironment("AzureAd__ClientId",  entraApiClientId)
    .WithEnvironment("AzureAd__Audience",  $"api://{entraApiClientId}")
    .WithEnvironment("AzureAd__Instance",  $"https://{entraAuthorityDomain}/")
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
        // MSAL config vars — VITE_ prefix makes them available to Vite at build/dev time
        .WithEnvironment("VITE_ENTRA_TENANT_ID",         entraTenantId)
        .WithEnvironment("VITE_ENTRA_SPA_CLIENT_ID",     entraSpaClientId)
        .WithEnvironment("VITE_ENTRA_AUTHORITY_DOMAIN",  entraAuthorityDomain)
        .WithEnvironment("VITE_ENTRA_API_SCOPE",         entraApiScope)
        .WithHttpsEndpoint(port: 56310, env: "DEV_SERVER_PORT")
        .WithExternalHttpEndpoints();

    builder.AddNpmApp("flowly-dashboard", "../flowly.client.dashboard", "dev")
        .WithReference(ingestion)
        .WithReference(server)
        .WithReference(shell)
        .WithHttpsEndpoint(port: 56311, env: "DEV_SERVER_PORT")
        .WithExternalHttpEndpoints();

    builder.AddNpmApp("flowly-ai-mfe", "../flowly.client.ai", "dev")
        .WithReference(server)
        .WithReference(shell)
        .WithHttpsEndpoint(port: 56312, env: "DEV_SERVER_PORT")
        .WithExternalHttpEndpoints();
}

builder.Build().Run();
