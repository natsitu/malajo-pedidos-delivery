namespace Malajo.Api.DTOs.Pedidos;
// recordemos que DTO define qué datos se transfieren en una operación(por ejemplo, React > Pedido JSON > Objeto "CrearPedidoDto")
public class CrearPedidoDto
{
    public string Cliente { get; set;} = string.Empty; // da propiedad a un valor iniciar de texto vacio.
    public string Telefono { get; set; } = string.Empty; // string porque permite conservar espacios y guiones.
    public string TipoEntrega { get; set; } = string.Empty;
    public string Direccion { get; set; } = string.Empty;
    public int ProductoId { get; set; }
    public int Cantidad { get; set; }
    public string Especificaciones { get; set; } = string.Empty;
}
