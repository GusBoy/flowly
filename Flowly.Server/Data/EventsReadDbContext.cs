using Microsoft.EntityFrameworkCore;

namespace Flowly.Server.Data;

public class EventsReadDbContext(DbContextOptions<EventsReadDbContext> options) : DbContext(options)
{
    public DbSet<EventReadEntity> Events => Set<EventReadEntity>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        builder.Entity<EventReadEntity>(e =>
        {
            e.ToTable("Events");
            e.HasKey(x => x.Id);
            e.HasIndex(x => x.ProjectToken);
            e.HasIndex(x => x.Timestamp);
        });
    }
}
