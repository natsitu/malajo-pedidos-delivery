using Malajo.Api.DTOs.Pedidos;
using Malajo.Api.Entities;

namespace Malajo.Api.Mappings;

// acá pasamos los datos del dto a la entidad Pedido y al revés.
// ojo que solo copia datos, las reglas van en el service
public static class PedidoMapper
{
    // cuando llega un pedido nuevo desde el formulario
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

    // cuando se edita un pedido que ya estaba cargado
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

    // esto es lo que le devolvemos a react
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
