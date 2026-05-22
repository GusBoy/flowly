using Microsoft.AspNetCore.Identity;

namespace Flowly.Server.Auth;

public class FlowlyUser : IdentityUser
{
    public string? EntraObjectId { get; set; }
}
