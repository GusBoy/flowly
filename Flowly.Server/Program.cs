using System.Text;
using Flowly.Server.Auth;
using Flowly.Server.Data;
using Flowly.Server.Endpoints;
using Flowly.Server.Services;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);

builder.AddServiceDefaults();
builder.AddNpgsqlDbContext<AuthDbContext>("authdb");
builder.AddNpgsqlDbContext<EventsReadDbContext>("eventsdb");
builder.Services.AddOpenApi();

builder.Services
    .AddIdentityCore<FlowlyUser>(o =>
    {
        o.Password.RequireNonAlphanumeric = false;
        o.Password.RequireDigit = false;
        o.Password.RequireUppercase = false;
        o.Password.RequireLowercase = false;
        o.Password.RequiredLength = 6;
        o.User.RequireUniqueEmail = true;
    })
    .AddRoles<IdentityRole>()
    .AddRoleManager<RoleManager<IdentityRole>>()
    .AddEntityFrameworkStores<AuthDbContext>();

var jwtKey = builder.Configuration["Jwt:Key"];
var jwtConfigured = !string.IsNullOrEmpty(jwtKey);
var useDevAuth = builder.Environment.IsDevelopment() && !jwtConfigured;

if (useDevAuth)
{
    builder.Services
        .AddAuthentication(DevAuthHandler.SchemeName)
        .AddScheme<AuthenticationSchemeOptions, DevAuthHandler>(
            DevAuthHandler.SchemeName, _ => { });
}
else
{
    builder.Services
        .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
        .AddJwtBearer(o =>
        {
            var key = Encoding.UTF8.GetBytes(jwtKey!);
            o.TokenValidationParameters = new TokenValidationParameters
            {
                ValidateIssuer = true,
                ValidateAudience = true,
                ValidateLifetime = true,
                ValidateIssuerSigningKey = true,
                ValidIssuer = builder.Configuration["Jwt:Issuer"],
                ValidAudience = builder.Configuration["Jwt:Audience"],
                IssuerSigningKey = new SymmetricSecurityKey(key),
            };
        });
}

builder.Services.AddAuthorization(o =>
{
    o.AddPolicy("GlobalOwner", p => p.RequireRole(RoleNames.Owner));
    o.AddPolicy("GlobalAdmin", p => p.RequireRole(RoleNames.Owner, RoleNames.Admin));
});

builder.Services.AddScoped<IAppAccess, AppAccess>();
builder.Services.AddScoped<AppAggregator>();
builder.Services.AddScoped<RoleSeeder>();

builder.Services.AddCors(options =>
    options.AddDefaultPolicy(policy =>
        policy.SetIsOriginAllowed(_ => true)
              .AllowAnyHeader()
              .AllowAnyMethod()));

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AuthDbContext>();
    await db.Database.MigrateAsync();
    await scope.ServiceProvider.GetRequiredService<RoleSeeder>().RunAsync();
}

app.MapDefaultEndpoints();

app.UseDefaultFiles();
app.MapStaticAssets();

if (app.Environment.IsDevelopment())
    app.MapOpenApi();

app.UseCors();
app.UseHttpsRedirection();
app.UseAuthentication();
app.UseAuthorization();

app.MapGroup("/auth").MapAuthEndpoints();

app.MapGroup("/v1/apps")
   .MapAppsEndpoints()
   .MapAppMembersEndpoints();
app.MapGroup("/v1/admin").MapAdminEndpoints();
app.MapGroup("/v1/me").MapMeEndpoints();
app.MapGroup("/v1").MapDashboardEndpoints();

app.MapGroup("/internal")
   .AddEndpointFilter<InternalKeyEndpointFilter>()
   .MapInternalAppsEndpoints();

app.MapFallbackToFile("/index.html");

app.Run();
