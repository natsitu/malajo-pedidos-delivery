using Malajo.Api.Data;
using Malajo.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace Malajo.Api.Repositories;

public class PedidoRepository : IPedidoRepository
{
    private readonly MalajoDbContext _context;

    public PedidoRepository(MalajoDbContext context)
    {
        _context = context;
    }

    public async Task<List<Pedido>> ObtenerTodosAsync() =>
        await _context.Pedidos.Include(p => p.Producto).ToListAsync();

    public async Task<Pedido?> ObtenerPorIdAsync(int id) =>
        await _context.Pedidos.Include(p => p.Producto)
            .FirstOrDefaultAsync(p => p.Id == id);

    public async Task<Pedido> CrearAsync(Pedido pedido)
    {
        _context.Pedidos.Add(pedido);
        await _context.SaveChangesAsync();
        return pedido;
    }

    public async Task ActualizarAsync(Pedido pedido)
    {
        _context.Pedidos.Update(pedido);
        await _context.SaveChangesAsync();
    }

    public async Task EliminarAsync(Pedido pedido)
    {
        _context.Pedidos.Remove(pedido);
        await _context.SaveChangesAsync();
    }
}