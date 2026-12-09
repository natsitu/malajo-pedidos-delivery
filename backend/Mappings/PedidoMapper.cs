using Malajo.Api.DTOs.Pedidos;
using Malajo.Api.Entities;

namespace Malajo.Api.Mappings;

// Pasa los datos de un DTO a la entidad Pedido y al revés.
// Solo copia datos, no tiene reglas de negocio.
public static class PedidoMapper
{
    // De CrearPedidoDto a un Pedido nuevo.
    public static Pedido AEntidad(CrearPedidoDto dto)
    {
        return new Pedido
        {
            Cliente = dto.Cliente,
            Telefono = dto.Telefono,
            TipoEntrega = dto.TipoEntrega,
            Direccion = dto.Direccion,
            ProductoId = dto.ProductoId,
            Cantidad = dto.Cantidad,
            Especificaciones = dto.Especificaciones
        };
    }

    // Copia los datos de ActualizarPedidoDto sobre un Pedido que ya existe.
    public static void ActualizarEntidad(Pedido pedido, ActualizarPedidoDto dto)
    {
        pedido.Cliente = dto.Cliente;
        pedido.Telefono = dto.Telefono;
        pedido.TipoEntrega = dto.TipoEntrega;
        pedido.Direccion = dto.Direccion;
        pedido.ProductoId = dto.ProductoId;
        pedido.Cantidad = dto.Cantidad;
        pedido.Especificaciones = dto.Especificaciones;
    }

    // De Pedido a PedidoRespuestaDto, que es lo que la API le devuelve al front.
    public static PedidoRespuestaDto ARespuestaDto(Pedido pedido)
    {
        return new PedidoRespuestaDto
        {
            Id = pedido.Id,
            Cliente = pedido.Cliente,
            Telefono = pedido.Telefono,
            TipoEntrega = pedido.TipoEntrega,
            Direccion = pedido.Direccion,
            ProductoId = pedido.ProductoId,
            Cantidad = pedido.Cantidad,
            Especificaciones = pedido.Especificaciones,
            Estado = pedido.Estado,
            Total = pedido.Total
        };
    }
}
