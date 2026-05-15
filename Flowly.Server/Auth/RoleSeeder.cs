using Microsoft.AspNetCore.Identity;

namespace Flowly.Server.Auth;

public class RoleSeeder(RoleManager<IdentityRole> roleManager)
{
    public async Task RunAsync()
    {
        foreach (var name in RoleNames.All)
        {
            if (!await roleManager.RoleExistsAsync(name))
                await roleManager.CreateAsync(new IdentityRole(name));
        }
    }
}
