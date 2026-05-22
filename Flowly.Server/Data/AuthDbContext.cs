using Flowly.Server.Auth;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Flowly.Server.Data;

public class AuthDbContext(DbContextOptions<AuthDbContext> options)
    : IdentityDbContext<FlowlyUser, IdentityRole, string>(options)
{
    public DbSet<AppEntity> Apps => Set<AppEntity>();
    public DbSet<AppMemberEntity> AppMembers => Set<AppMemberEntity>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<AppEntity>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasIndex(x => x.Key).IsUnique();
            e.HasIndex(x => x.Token).IsUnique();
            e.Property(x => x.Key).HasMaxLength(32).IsRequired();
            e.Property(x => x.Name).HasMaxLength(128).IsRequired();
            e.Property(x => x.Token).HasMaxLength(64).IsRequired();
        });

        builder.Entity<AppMemberEntity>(e =>
        {
            e.HasKey(x => new { x.AppId, x.UserId });

            e.HasOne(x => x.App)
                .WithMany(a => a.Members)
                .HasForeignKey(x => x.AppId)
                .OnDelete(DeleteBehavior.Cascade);

            e.HasOne(x => x.User)
                .WithMany()
                .HasForeignKey(x => x.UserId)
                .OnDelete(DeleteBehavior.Restrict);

            e.Property(x => x.Role).HasConversion<int>();
        });

        builder.Entity<FlowlyUser>(e =>
        {
            e.HasIndex(u => u.EntraObjectId)
                .IsUnique()
                .HasFilter("\"EntraObjectId\" IS NOT NULL");
        });
    }
}
