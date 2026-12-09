namespace Malajo.Api.DTOs.Pedidos;
// Recibe los valores del formulario al editar un pedido ya existente. Se los pasa al servicio, que guarda los cambios
public class ActualizarPedidoDto
{
    public string Cliente { get; set; } = string.Empty;
    public string Telefono { get; set; } = string.Empty;
    public string TipoEntrega { get; set; } = string.Empty;
    public string Direccion { get; set; } = string.Empty;
    public int ProductoId { get; set; }
    public int Cantidad { get; set; }
    public string Especificaciones { get; set; } = string.Empty;
}