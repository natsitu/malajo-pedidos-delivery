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

            // Catálogo del menú: mismos ids, nombres y precios que el front
            e.HasData(
                new Producto { Id = 1,  Nombre = "Pizza Muzarella",               Precio = 7500m },
                new Producto { Id = 2,  Nombre = "Pizza Malajo",                  Precio = 8000m },
                new Producto { Id = 3,  Nombre = "Pizza Especial",                Precio = 10000m },
                new Producto { Id = 4,  Nombre = "Hamburguesa Comun",             Precio = 8000m },
                new Producto { Id = 5,  Nombre = "Super Hamburguesa",             Precio = 14000m },
                new Producto { Id = 6,  Nombre = "Sanguche de Milanesa comun",    Precio = 9000m },
                new Producto { Id = 7,  Nombre = "Sanguche de Milanesa especial", Precio = 10000m },
                new Producto { Id = 8,  Nombre = "Napo para 1",                   Precio = 10000m },
                new Producto { Id = 9,  Nombre = "Napo para 2",                   Precio = 18000m },
                new Producto { Id = 10, Nombre = "Papas Cheddar",                 Precio = 6000m },
                new Producto { Id = 11, Nombre = "Papas al Verdeo",               Precio = 6000m },
                new Producto { Id = 12, Nombre = "Mexicano",                      Precio = 10000m }
            );
        });

        modelBuilder.Entity<Pedido>(e =>
        {
            e.Property(p => p.Cliente).HasMaxLength(100).IsRequired();
            e.Property(p => p.Telefono).HasMaxLength(30).IsRequired();
            e.Property(p => p.TipoEntrega).HasMaxLength(30).IsRequired();
            e.Property(p => p.Direccion).HasMaxLength(200);
            e.Property(p => p.Especificaciones).HasMaxLength(500);
            e.Property(p => p.Estado).HasMaxLength(30).IsRequired();
            e.Property(p => p.Total).HasColumnType("decimal(10,2)");

            e.HasOne(p => p.Producto)
             .WithMany()
             .HasForeignKey(p => p.ProductoId);
        });
    }
}