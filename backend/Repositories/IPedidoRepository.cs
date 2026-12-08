using Malajo.Api.Entities;

namespace Malajo.Api.Repositories;

public interface IPedidoRepository
{
    Task<List<Pedido>> ObtenerTodosAsync();
    Task<Pedido?> ObtenerPorIdAsync(int id);
    Task<Pedido> CrearAsync(Pedido pedido);
    Task ActualizarAsync(Pedido pedido);
    Task EliminarAsync(Pedido pedido);
}