namespace Malajo.Api.Entities;

public class Pedido
{
    public int Id { get; set; }
    public int ProductoId { get; set; }
    public Producto? Producto { get; set; }
    public int Cantidad { get; set; }
    public string Entrega { get; set; } = string.Empty;
    public decimal Total { get; set; }
    public string Estado { get; set; } = "Pendiente";
}