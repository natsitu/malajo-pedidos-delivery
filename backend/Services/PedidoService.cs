using Malajo.Api.DTOs.Pedidos;
using Malajo.Api.Mappings;
using Malajo.Api.Repositories;

namespace Malajo.Api.Services;

public class PedidoService : IPedidoService
{
    private readonly IPedidoRepository _pedidoRepository;
    private readonly IProductoRepository _productoRepository;

    public PedidoService(IPedidoRepository pedidoRepository, IProductoRepository productoRepository)
    {
        _pedidoRepository = pedidoRepository;
        _productoRepository = productoRepository;
    }

    public async Task<List<PedidoRespuestaDto>> ObtenerTodosAsync()
    {
        var pedidos = await _pedidoRepository.ObtenerTodosAsync();

        var resultado = new List<PedidoRespuestaDto>();
        foreach (var pedido in pedidos)
        {
            resultado.Add(PedidoMapper.ARespuestaDto(pedido));
        }
        return resultado;
    }

    public async Task<PedidoRespuestaDto?> CrearAsync(CrearPedidoDto dto)
    {
        // primero chequeamos que el producto exista, si no no hay pedido
        var producto = await _productoRepository.ObtenerPorIdAsync(dto.ProductoId);
        if (producto == null)
        {
            return null;
        }

        var pedido = PedidoMapper.AEntidad(dto);
        pedido.Estado = "Pendiente";
        pedido.Total = CalcularTotal(producto.Precio, dto.Cantidad, dto.TipoEntrega);

        await _pedidoRepository.CrearAsync(pedido);
        return PedidoMapper.ARespuestaDto(pedido);
    }

    public async Task<PedidoRespuestaDto?> ActualizarAsync(int id, ActualizarPedidoDto dto)
    {
        var pedido = await _pedidoRepository.ObtenerPorIdAsync(id);
        var producto = await _productoRepository.ObtenerPorIdAsync(dto.ProductoId);
        if (pedido == null || producto == null)
        {
            return null;
        }

        PedidoMapper.ActualizarEntidad(pedido, dto);
        pedido.Total = CalcularTotal(producto.Precio, dto.Cantidad, dto.TipoEntrega);

        await _pedidoRepository.ActualizarAsync(pedido);
        return PedidoMapper.ARespuestaDto(pedido);
    }

    public async Task<PedidoRespuestaDto?> CambiarEstadoAsync(int id, CambiarEstadoPedidoDto dto)
    {
        var pedido = await _pedidoRepository.ObtenerPorIdAsync(id);
        if (pedido == null)
        {
            return null;
        }

        pedido.Estado = dto.Estado;

        await _pedidoRepository.ActualizarAsync(pedido);
        return PedidoMapper.ARespuestaDto(pedido);
    }

    public async Task<bool> EliminarAsync(int id)
    {
        var pedido = await _pedidoRepository.ObtenerPorIdAsync(id);
        if (pedido == null)
        {
            return false;
        }

        await _pedidoRepository.EliminarAsync(pedido);
        return true;
    }

    // si es delivery le sumamos los $1500 del envío, si retira en el local no
    private decimal CalcularTotal(decimal precio, int cantidad, string tipoEntrega)
    {
        decimal envio = 0;
        if (tipoEntrega == "Delivery")
        {
            envio = 1500;
        }
        return precio * cantidad + envio;
    }
}
