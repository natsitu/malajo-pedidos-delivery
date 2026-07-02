import { useEffect, useState } from "react";

//Creamos el componente: formulario de pedidos, con sus respectivos props.
function PedidoForm({
  productos,  
  pedidoEditando, 
  tarifaEnvio,
  onGuardarPedido,
  onCancelarEdicion,
}) {

  // Estados internos del formulario.
  // Cada estado guarda lo que el usuario escribe o selecciona en pantalla.
  const [cliente, setCliente] = useState("");
  const [telefono, setTelefono] = useState("");
  const [tipoEntrega, setTipoEntrega] = useState("Delivery");
  const [direccion, setDireccion] = useState("");
  const [productoId, setProductoId] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [especificaciones, setEspecificaciones] = useState("");

  // Este useEffect se ejecuta cada vez que cambia pedidoEditando.
  // Sirve para cargar en el formulario los datos del pedido seleccionado para editar.
  useEffect(() => {
    if (pedidoEditando) {
      setCliente(pedidoEditando.cliente);
      setTelefono(pedidoEditando.telefono);
      setTipoEntrega(pedidoEditando.tipoEntrega);
      setDireccion(pedidoEditando.direccion);
      setProductoId(String(pedidoEditando.productoId));
      setCantidad(pedidoEditando.cantidad);
      setEspecificaciones(pedidoEditando.especificaciones);
    }
  }, [pedidoEditando]); 

  // Buscamos el producto elegido dentro de productos.js.
  // El pedido guarda productoId, por eso comparamos el id del producto.
  const productoSeleccionado = productos.find(  //find busca un elemento dentro de una lista
    (producto) => producto.id === Number(productoId)  
  );

  // Si hay un producto seleccionado, tomamos su precio desde productos.js.
  // Usamos Number porque en productos.js los precios están escritos como texto.
  const precioUnitario = productoSeleccionado
    ? Number(productoSeleccionado.precio)  
    : 0;

  // Cálculo del subtotal: precio del producto * cantidad.
  const subtotal = precioUnitario * cantidad;

  // Si es Delivery, se cobra tarifa de envío.
  // Si es Retiro en local, el envío vale 0.
  const envio = tipoEntrega === "Delivery" ? Number(tarifaEnvio || 0) : 0;

  // Total final del pedido.
  const total = subtotal + envio;

  // Limpia el formulario y lo deja en su estado inicial.
  function limpiarFormulario() {
    setCliente("");
    setTelefono("");
    setTipoEntrega("Delivery");
    setDireccion("");
    setProductoId("");
    setCantidad(1);
    setEspecificaciones("");
  }

  // Aumenta la cantidad en 1.
  function aumentarCantidad() {
    setCantidad(cantidad + 1);
  }

  // Disminuye la cantidad en 1, pero no permite que sea menor que 1.
  function disminuirCantidad() {
    if (cantidad > 1) {
      setCantidad(cantidad - 1);
    }
  }

  // Cambia el tipo de entrega.
  // Si el usuario elige Retiro en local, limpiamos la dirección porque no hace falta.
  function cambiarTipoEntrega(event) {  //event es la información del evento que acaba de ocurrir.
    const nuevoTipoEntrega = event.target.value;

    setTipoEntrega(nuevoTipoEntrega);  //Actualiza el estado tipoEntrega.

  //Si el usuario elige Retiro en local, se borra la dirección.
    if (nuevoTipoEntrega === "Retiro en local") {
      setDireccion("");
    }
  }

  // Esta función se ejecuta cuando el usuario envía el formulario.
  function manejarEnvioFormulario(event) {
    // Evita que el formulario recargue la página.
    event.preventDefault();

    // Validaciones obligatorias simples para evitar guardar pedidos incompletos.
    if (!cliente || !telefono || !productoId) {
      alert("Completá cliente, teléfono y producto.");
      return;
    }

    if (tipoEntrega === "Delivery" && !direccion) {
      alert("Para delivery tenés que cargar una dirección.");
      return;
    }

    if (cantidad < 1) {
      alert("La cantidad debe ser mayor a 0.");
      return;
    }

    // Armamos el objeto pedido que se va a enviar a app.jsx respetando la estructura definida.
    // No guardamos producto ni precio porque esos datos se obtienen desde productos.js.
    // Tampoco guardamos subtotal, envío ni total porque son datos calculados.
    const pedido = {
      cliente,
      telefono,
      tipoEntrega,
      direccion: tipoEntrega === "Delivery" ? direccion : "",  // Si es Delivery, guardo la dirección. Si es Retiro en local, guardo un texto vacío.
      productoId: Number(productoId),
      cantidad: Number(cantidad),
      especificaciones,
      estado: pedidoEditando ? pedidoEditando.estado : "Pendiente",  //Si estoy editando, mantengo el estado que ya tenía el pedido. Si es un pedido nuevo, empieza como Pendiente.
    };

    // Si estamos editando, mantenemos el mismo id del pedido.
    // Esto sirve para que App.jsx actualice el pedido correcto.
    if (pedidoEditando) {
      pedido.id = pedidoEditando.id;
    }

    // Enviamos el pedido a App.jsx.
    // App.jsx decide si lo crea o lo actualiza usando la API.
    // Comunicación componente padre (app.jsx)
    onGuardarPedido(pedido);

    // Después de guardar, limpiamos el formulario.
    limpiarFormulario();
  }

  // Esta función se ejecuta cuando el usuario toca “Cancelar edición”.
  // Limpia el formulario y avisa a App.jsx que ya no hay pedido editando.
  function manejarCancelarEdicion() {
    limpiarFormulario();
    onCancelarEdicion();
  }

  return (  //El return devuelve el JSX que React va a mostrar en pantalla. En este caso, muestra el formulario para cargar o editar pedidos.
        
    <div className="card p-3 mb-4"> {/*p agrega espacio interno y mb margen abajo*/}
      <h2 className="h4 mb-3">
        {pedidoEditando ? "Editar pedido" : "Nuevo pedido"} {/*Si pedidoEditando existe, mostrar “Editar pedido”. Si no existe, mostrar “Nuevo pedido”. */}
      </h2>

    {/*Si hay un pedido editándose, mostrar el estado actual.*/}
      {pedidoEditando && (  
        <p>
          Estado actual: <strong>{pedidoEditando.estado}</strong>  
        </p>
      )}

      {/*Cuando el usuario envíe el formulario, ejecutá esta función.
      El formulario usa onSubmit para ejecutar la función manejarEnvioFormulario cuando el usuario guarda el pedido.
      */}
      <form onSubmit={manejarEnvioFormulario}>
        <div className="mb-3">
          <label className="form-label">Cliente</label>
          <input
            type="text"
            className="form-control"
            value={cliente}
            onChange={(event) => setCliente(event.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Teléfono</label>
          <input
            type="text"
            className="form-control"
            value={telefono}
            onChange={(event) => setTelefono(event.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Tipo de entrega</label>
          <select
            className="form-select"
            value={tipoEntrega}
            onChange={cambiarTipoEntrega}
          >
            <option value="Delivery">Delivery</option>
            <option value="Retiro en local">Retiro en local</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Dirección</label>
          <input
            type="text"
            className="form-control"
            value={direccion}
            onChange={(event) => setDireccion(event.target.value)}
            disabled={tipoEntrega === "Retiro en local"}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Producto</label>
          <select
            className="form-select"
            value={productoId}
            onChange={(event) => setProductoId(event.target.value)}
          >
            <option value="">Seleccionar producto</option>

            {productos.map((producto) => (
              <option key={producto.id} value={producto.id}>
                {producto.nombre} - ${producto.precio}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Cantidad</label>

          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={disminuirCantidad}
            >
              -
            </button>

            <input
              type="number"
              className="form-control text-center"
              value={cantidad}
              onChange={(event) => setCantidad(Number(event.target.value))}
              min="1"
            />

            <button
              type="button"
              className="btn btn-secondary"
              onClick={aumentarCantidad}
            >
              +
            </button>
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Especificaciones</label>
          <textarea
            className="form-control"
            rows="3"
            value={especificaciones}
            onChange={(event) => setEspecificaciones(event.target.value)}
          ></textarea>
        </div>

        <div className="border p-3 mb-3">
          <p>Precio unitario: ${precioUnitario}</p>
          <p>Subtotal: ${subtotal}</p>
          <p>Envío: ${envio}</p>
          <strong>Total: ${total}</strong>
        </div>

        <button type="submit" className="btn btn-primary me-2">
          {pedidoEditando ? "Aceptar cambios" : "Agregar pedido"}
        </button>

        {pedidoEditando && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={manejarCancelarEdicion}
          >
            Cancelar edición
          </button>
        )}
      </form>
    </div>
  );
}

export default PedidoForm;