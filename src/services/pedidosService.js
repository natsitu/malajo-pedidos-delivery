// Esta es la URL base de la API creada con JSON Server.
// Todos los pedidos se guardan y se consultan desde esta dirección.
const API_URL = "http://localhost:3001/pedidos";


// GET - Obtener todos los pedidos
// Esta función sirve para traer la lista completa de pedidos desde db.json.
export async function obtenerPedidos() {
  // fetch hace la petición a la API.
  // Como no indicamos método, por defecto usa GET.
  const response = await fetch(API_URL);

  // response.ok verifica si la respuesta fue correcta.
  // Si hubo algún error, mostramos un mensaje.
  if (!response.ok) {
    throw new Error("Error al obtener los pedidos");
  }

  // Convertimos la respuesta a formato JSON.
  const pedidos = await response.json();

  // Devolvemos los pedidos para que App.jsx pueda usarlos.
  return pedidos;
}


// POST - Crear un pedido nuevo
// Esta función recibe un pedido y lo guarda en JSON Server.
export async function crearPedido(pedido) {
  const response = await fetch(API_URL, {
    // POST se usa para crear un nuevo registro.
    method: "POST",

    // Indicamos que vamos a enviar datos en formato JSON.
    headers: {
      "Content-Type": "application/json",
    },

    // Convertimos el objeto pedido a texto JSON para enviarlo.
    body: JSON.stringify(pedido),
  });

  if (!response.ok) {
    throw new Error("Error al crear el pedido");
  }

  // JSON Server devuelve el pedido creado, normalmente con su id.
  const pedidoCreado = await response.json();

  return pedidoCreado;
}


// PUT - Actualizar un pedido completo
// Esta función recibe el id del pedido y los nuevos datos.
export async function actualizarPedido(id, pedido) {
  const response = await fetch(`${API_URL}/${id}`, {
    // PUT se usa para reemplazar o actualizar un registro completo.
    method: "PUT",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(pedido),
  });

  if (!response.ok) {
    throw new Error("Error al actualizar el pedido");
  }

  const pedidoActualizado = await response.json();

  return pedidoActualizado;
}


// DELETE - Eliminar un pedido
// Esta función recibe el id del pedido que queremos borrar.
export async function eliminarPedido(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    // DELETE se usa para eliminar un registro.
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Error al eliminar el pedido");
  }

  // Si salió bien, devolvemos true para indicar que se eliminó.
  return true;
}


// PATCH - Actualizar solamente el estado del pedido
// Esta función se usa cuando cambiamos el estado desde la tabla.
export async function actualizarEstadoPedido(id, nuevoEstado) {
  const response = await fetch(`${API_URL}/${id}`, {
    // PATCH se usa para modificar solo una parte del registro.
    method: "PATCH",

    headers: {
      "Content-Type": "application/json",
    },

    // En este caso solo enviamos el campo estado.
    body: JSON.stringify({
      estado: nuevoEstado,
    }),
  });

  if (!response.ok) {
    throw new Error("Error al actualizar el estado del pedido");
  }

  const pedidoActualizado = await response.json();

  return pedidoActualizado;
}