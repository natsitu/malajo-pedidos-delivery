using Malajo.Api.DTOs.Pedidos;
using Microsoft.AspNetCore.Mvc; // ControllerBase
using Malajo.Api.Services;

namespace Malajo.Api.Controllers;

[ApiController]
[Route("api/pedidos")]
public class PedidosController : ControllerBase
{
    private readonly IPedidoService _servicio;

    public PedidosController(IPedidoService servicio)
    {
        _servicio = servicio;
    }

[HttpGet]
public async Task<ActionResult<IEnumerable<PedidoRespuestaDto>>> ObtenerTodosAsync() 
// espera a que el servicio le devuelva la coleccion de pedidos
    {
        var pedidos = await _servicio.ObtenerTodosAsync();
        return Ok(pedidos);
        
    }

[HttpPost]
public async Task<ActionResult<PedidoRespuestaDto>> CrearAsync([FromBody] CrearPedidoDto dto)
// Entrada: el json de react se convierte en CrearPedidoDto
// Salida: PedidoRespuestaDto se envia a react como json (despues de pasar a servicio)
{
    var pedidoCreado = await _servicio.CrearAsync(dto);

    if (pedidoCreado is null)
    {
        return BadRequest();
    }

    return StatusCode(201, pedidoCreado);
}

[HttpPut("{id}")] 
public async Task<ActionResult<PedidoRespuestaDto>> ActualizarAsync(int id, [FromBody] ActualizarPedidoDto dto)
    {
        var pedidoActualizado = await _servicio.ActualizarAsync(id, dto);

        if(pedidoActualizado is null)
        {
            return NotFound();
        }

        return Ok(pedidoActualizado);
    }

[HttpPatch("{id}/estado")]
public async Task<ActionResult<PedidoRespuestaDto>> CambiarEstadoAsync(
    int id, [FromBody] CambiarEstadoPedidoDto dto)
    {
        var pedidoActualizado = await _servicio.CambiarEstadoAsync(id, dto);

        if(pedidoActualizado is null)
        {
            return NotFound();
        }
        return Ok(pedidoActualizado);
    }


[HttpDelete("{id}")]
public async Task<IActionResult> EliminarAsync(int id)
    {
        var eliminado = await _servicio.EliminarAsync(id);

        if(!eliminado)
        {
            return NotFound(); // no encontro con ese ID
        }
        return NoContent(); // se elimino
       
    }
// elegimos IactionResult porque al eliminar un pedido, el endpoint no necesita especificar su DTO como respuesta en cuerpo

}


