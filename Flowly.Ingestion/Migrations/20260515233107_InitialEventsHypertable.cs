using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Flowly.Ingestion.Migrations
{
    /// <inheritdoc />
    public partial class InitialEventsHypertable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // Enable extensions bundled with timescale/timescaledb-ha image.
            // Idempotent — safe on existing databases. Targets the current
            // database (eventsdb), not the postgres bootstrap DB.
            migrationBuilder.Sql("CREATE EXTENSION IF NOT EXISTS timescaledb;");
            migrationBuilder.Sql("CREATE EXTENSION IF NOT EXISTS vector;");

            migrationBuilder.CreateTable(
                name: "Events",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Timestamp = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false),
                    ProjectToken = table.Column<string>(type: "text", nullable: false),
                    EventName = table.Column<string>(type: "text", nullable: false),
                    UserId = table.Column<string>(type: "text", nullable: false),
                    PropertiesJson = table.Column<string>(type: "jsonb", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Events", x => new { x.Timestamp, x.Id });
                });

            migrationBuilder.CreateIndex(
                name: "IX_Events_ProjectToken",
                table: "Events",
                column: "ProjectToken");

            migrationBuilder.CreateIndex(
                name: "IX_Events_PropertiesJson",
                table: "Events",
                column: "PropertiesJson")
                .Annotation("Npgsql:IndexMethod", "gin");

            // Convert Events into a TimescaleDB hypertable partitioned by Timestamp.
            // chunk_time_interval = 1 day matches PRD retention/query patterns.
            // if_not_exists makes the migration replay-safe.
            migrationBuilder.Sql(@"
                SELECT create_hypertable(
                    '""Events""',
                    'Timestamp',
                    chunk_time_interval => INTERVAL '1 day',
                    if_not_exists => TRUE
                );");

            // 90-day retention per PRD §10 (Privacy / cost ceiling).
            // Defer the policy if you want longer hot-storage in dev — just
            // remove this Sql() call or override with INTERVAL '365 days'.
            migrationBuilder.Sql(@"
                SELECT add_retention_policy(
                    '""Events""',
                    INTERVAL '90 days',
                    if_not_exists => TRUE
                );");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Drop retention policy and the hypertable. Extensions left in place
            // — they're database-scoped and may be used by future migrations.
            migrationBuilder.Sql(@"
                SELECT remove_retention_policy('""Events""', if_exists => TRUE);");

            migrationBuilder.DropTable(
                name: "Events");
        }
    }
}
