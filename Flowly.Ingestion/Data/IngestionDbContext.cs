using Microsoft.EntityFrameworkCore;

namespace Flowly.Ingestion.Data;

public class IngestionDbContext(DbContextOptions<IngestionDbContext> options) : DbContext(options)
{
    public DbSet<EventEntity> Events => Set<EventEntity>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        builder.Entity<EventEntity>(e =>
        {
            // Composite PK with Timestamp first — required for TimescaleDB hypertable
            // (all unique constraints must include the partitioning column) and aligns
            // with time-range query access patterns.
            e.HasKey(x => new { x.Timestamp, x.Id });
            e.HasIndex(x => x.ProjectToken);

            // Store JSON properties as native JSONB for GIN-indexable querying.
            e.Property(x => x.PropertiesJson).HasColumnType("jsonb");
            e.HasIndex(x => x.PropertiesJson).HasMethod("gin");
        });
    }
}
