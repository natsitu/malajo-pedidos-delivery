namespace Malajo.Api.Entities;

public class Pedido
{
    public int Id { get; set; }

    // Datos que vienen del formulario
    public string Cliente { get; set; } = string.Empty;
    public string Telefono { get; set; } = string.Empty;
    public string TipoEntrega { get; set; } = "Delivery"; // "Delivery" o "Retiro en local"
    public string Direccion { get; set; } = string.Empty; // "" si es retiro
    public int ProductoId { get; set; }
    public Producto? Producto { get; set; }
    public int Cantidad { get; set; } = 1;
    public string Especificaciones { get; set; } = string.Empty;
    public string Estado { get; set; } = "Pendiente";

    
    public decimal Total { get; set; }
}