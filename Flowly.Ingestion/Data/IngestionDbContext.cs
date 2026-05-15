using Microsoft.EntityFrameworkCore;

namespace Flowly.Ingestion.Data;

public class IngestionDbContext(DbContextOptions<IngestionDbContext> options) : DbContext(options)
{
    public DbSet<EventEntity> Events => Set<EventEntity>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        builder.Entity<EventEntity>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasIndex(x => x.ProjectToken);
            e.HasIndex(x => x.Timestamp);
        });
    }
}
