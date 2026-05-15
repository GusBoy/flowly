using System.Security.Claims;

namespace Flowly.Server.Auth;

public static class ClaimsPrincipalExtensions
{
    public static string? UserId(this ClaimsPrincipal user)
        => user.FindFirstValue(ClaimTypes.NameIdentifier)
        ?? user.FindFirstValue("oid")      // Microsoft Entra object id
        ?? user.FindFirstValue("sub");     // OIDC standard (Google, etc.)

    public static string? Email(this ClaimsPrincipal user)
        => user.FindFirstValue(ClaimTypes.Email)
        ?? user.FindFirstValue("email")            // Google standard
        ?? user.FindFirstValue("preferred_username") // Microsoft v2 access token
        ?? user.FindFirstValue("emails");          // Entra External ID array claim
}
