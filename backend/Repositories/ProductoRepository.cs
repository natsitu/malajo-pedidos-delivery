using Malajo.Api.Data;
using Malajo.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace Malajo.Api.Repositories;

public class ProductoRepository : IProductoRepository
{
    private readonly MalajoDbContext _context;

    public ProductoRepository(MalajoDbContext context)
    {
        _context = context;
    }

    public async Task<List<Producto>> ObtenerTodosAsync() =>
        await _context.Productos.ToListAsync();

    public async Task<Producto?> ObtenerPorIdAsync(int id) =>
        await _context.Productos.FindAsync(id);
}