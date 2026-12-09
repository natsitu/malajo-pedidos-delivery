using Malajo.Api.DTOs.Pedidos;

namespace Malajo.Api.Services;

// recordemos que el controller usa esta interfaz y no PedidoService directamente
public interface IPedidoService
{
    Task<List<PedidoRespuestaDto>> ObtenerTodosAsync();

    // si el producto no existe devuelve null
    Task<PedidoRespuestaDto?> CrearAsync(CrearPedidoDto dto);

    // null si no encuentra el pedido o el producto
    Task<PedidoRespuestaDto?> ActualizarAsync(int id, ActualizarPedidoDto dto);

    // null si no encuentra el pedido
    Task<PedidoRespuestaDto?> CambiarEstadoAsync(int id, CambiarEstadoPedidoDto dto);

    // false si no había ningún pedido con ese id
    Task<bool> EliminarAsync(int id);
}
