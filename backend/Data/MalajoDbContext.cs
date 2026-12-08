using Malajo.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace Malajo.Api.Data;

public class MalajoDbContext : DbContext
{
    public MalajoDbContext(DbContextOptions<MalajoDbContext> options)
        : base(options) { }

    public DbSet<Pedido> Pedidos => Set<Pedido>();
    public DbSet<Producto> Productos => Set<Producto>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Producto>(e =>
        {
            e.Property(p => p.Nombre).HasMaxLength(100).IsRequired();
            e.Property(p => p.Precio).HasColumnType("decimal(10,2)");
            // Catálogo inicial: reemplazalo por los productos reales de db.json
            e.HasData(
                new Producto { Id = 1, Nombre = "Producto de ejemplo 1", Precio = 1000m },
                new Producto { Id = 2, Nombre = "Producto de ejemplo 2", Precio = 2000m }
            );
        });

        modelBuilder.Entity<Pedido>(e =>
        {
            e.Property(p => p.Total).HasColumnType("decimal(10,2)");
            e.Property(p => p.Estado).HasMaxLength(30);
            e.Property(p => p.Entrega).HasMaxLength(50);
            e.HasOne(p => p.Producto)
             .WithMany()
             .HasForeignKey(p => p.ProductoId);
        });
    }
}