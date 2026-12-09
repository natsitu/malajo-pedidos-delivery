namespace Malajo.Api.DTOs.Pedidos;
// modifica unicamente el estado. Por eso tiene una propiedad. con los datos llamara CambiarEstadoAsync  
public class CambiarEstadoPedidoDto
{
    public string Estado { get; set; } = string.Empty;
}