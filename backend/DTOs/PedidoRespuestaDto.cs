namespace Malajo.Api.DTOs.Pedidos;
// define los datos de un pedido que la api devuelve a react.
// como su id, su estado y su total
public class PedidoRespuestaDto
{
    public int Id { get; set; }
    public string Cliente { get; set; } = string.Empty;
    public string Telefono { get; set; } = string.Empty;
    public string TipoEntrega { get; set; } = string.Empty;
    public string Direccion { get; set; } = string.Empty;
    public int ProductoId { get; set; }
    public int Cantidad { get; set; }
    public string Especificaciones { get; set; } = string.Empty;
    public string Estado { get; set; } = string.Empty;
    public decimal Total { get; set; }
}