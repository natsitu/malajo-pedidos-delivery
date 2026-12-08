using Malajo.Api.DTOs.Pedidos;

namespace Malajo.Api.Services;

// Interfaz del servicio de pedidos.
// El controller usa esta interfaz, no la clase PedidoService directamente.
public interface IPedidoService
{
    Task<List<PedidoRespuestaDto>> ObtenerTodosAsync();

    // Devuelve null si el producto no existe.
    Task<PedidoRespuestaDto?> CrearAsync(CrearPedidoDto dto);

    // Devuelve null si el pedido o el producto no existen.
    Task<PedidoRespuestaDto?> ActualizarAsync(int id, ActualizarPedidoDto dto);

    // Devuelve null si el pedido no existe.
    Task<PedidoRespuestaDto?> CambiarEstadoAsync(int id, CambiarEstadoPedidoDto dto);

    // Devuelve false si el pedido no existe.
    Task<bool> EliminarAsync(int id);
}
