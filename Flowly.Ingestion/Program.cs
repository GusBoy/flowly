using Flowly.Ingestion.Data;
using Flowly.Ingestion.Endpoints;
using Flowly.Ingestion.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.AddServiceDefaults();
builder.AddNpgsqlDbContext<IngestionDbContext>("eventsdb");
builder.Services.AddSingleton<EventBroadcaster>();
builder.Services.AddOpenApi();

builder.Services.AddMemoryCache();
builder.Services.AddTransient<InternalKeyHandler>();
builder.Services.AddHttpClient<ITokenValidator, TokenValidator>(c =>
{
    c.BaseAddress = new Uri("https+http://flowly-server");
}).AddHttpMessageHandler<InternalKeyHandler>();

builder.Services.AddCors(options =>
    options.AddDefaultPolicy(policy =>
        policy.SetIsOriginAllowed(_ => true)
              .AllowAnyHeader()
              .AllowAnyMethod()));

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<IngestionDbContext>();
    await db.Database.MigrateAsync();
}

app.MapDefaultEndpoints();

if (app.Environment.IsDevelopment())
    app.MapOpenApi();

app.UseCors();
app.UseHttpsRedirection();

app.MapGroup("/v1/events").MapEventEndpoints();

app.Run();
