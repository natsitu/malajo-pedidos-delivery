import { useState } from 'react';
import { useEffect } from 'react';
import Header from "./components/Header";
import PedidoTable from "./components/PedidoTable";
import productos from "./data/productos";
import PedidoForm from "./components/PedidoForm";
import { obtenerPedidos, crearPedido, actualizarPedido, eliminarPedido, actualizarEstadoPedido} from "./services/pedidosService";
import "./styles/App.css";

const TARIFA_ENVIO = 1500; // ejemplo
function App() {

const [pedidos, setPedidos] = useState([]);          // lista de TODOS los pedidos, arranca vacía
const [pedidoEditando, setPedidoEditando] = useState(null);  // arranca en null hasta que se obtenga un pedido para editar

    useEffect(() => { // se ejecuta una sola vez cuando el componente se monta
      async function cargarPedidos() { // funcion para cargar todos los pedidos en el array, devuelto por la API
        try {
        const data = await obtenerPedidos(); // debido a que es asincronico, se usa await para esperar la respuesta de la API
        setPedidos(data); // cuando la API responde devuelve el array de los pedidos. lo guarda en data y despues actualiza el estado pedidos usando setpedidos
        } catch (error) { // captura errores si falla la carga de pedidos
          console.error("Error al cargar pedidos:", error)
        }
      }
      cargarPedidos(); // se ejecuta la funcion al primer montaje.
      // de esa forma pedidos deja de ser un array vacio para contener los pedidos que vienen desde la API
    }, []);

  function manejarEditarPedido(pedido) {
    setPedidoEditando(pedido);
  } // funcion para guardar en el estado, cual pedido fue seleccionado para editar 

  async function manejarEliminarPedido(id) { // elimina el pedido mediante el respectivo ID. Se comunica mediante la API y borra el registro en la db
      try {
       await eliminarPedido(id);

       setPedidos((pedidosActuales) =>
        pedidosActuales.filter((pedido) => pedido.id !== id) // De la lista de pedidos, queda con todos menos con el  pedido cuyo id coincide con el eliminado
      ); // filtrer revisa la lista y crea una nueva con los pedidos que tienen un id diferente al id que se busca.

        setPedidoEditando((pedidoActual) => // evitar que el formulario siga editando un pedido que ya fue eliminado.
          pedidoActual && pedidoActual.id === id ? null : pedidoActual
      );


      } catch(error) {
        console.log("Error al eliminar al pedido", error);
      }
  } 

  async function manejarGuardarPedido(pedido) {
    try {
      if(pedidoEditando) { // si el if tiene un pedido adentro se lo edita, en cierto caso de que tenga null se crea el pedido
        const pedidoActualizado = await actualizarPedido(pedido.id, pedido); // comunica a la API para que actualice

        setPedidos((pedidosActuales) =>  // actualizamos el estaso local. se recorre todo el array
          pedidosActuales.map((pd) => 
            pd.id === pedidoActualizado.id ? pedidoActualizado : pd // si los id son iguales, entonces el codigo devuelve pedidoActualizado, si la comparacion es falsa, el codigo devuelve el pedido original. O sea que los demas que no coincidan al id los deja igual   
        )
     );
      setPedidoEditando(null); // al terminar de editar se vacia el pedido seleccionado. para que el formulario se muestre vacio al guardar
      } else {
          const pedidoCreado = await crearPedido(pedido); // se comunica a la API el nuevo pedido, con id nuevos
          setPedidos((pedidosActuales) => [...pedidosActuales, pedidoCreado]); //se usa spread operator para que react sepa que el array se actualizo, y asi pueda mostrar el nuevo pedido creado en pantalla
      } 
    } catch(error) {
      console.error("Error al guardar el pedido:", error);
    }
  } 
  
  function manejarCancelarEdicion() {
    setPedidoEditando(null);
  } // pasa cuando el usuario quiere editar el pedido, pero se arrepiente. 
  // Se debe volver al formulario en estado normal (vacio) sin guardar ningun cambio.

async function manejarCambiarEstado(id, nuevoEstado) {
  try {
    const pedidoActualizado = await actualizarEstadoPedido(id, nuevoEstado); // se guarda la llamada api el pedidoActualizado
      setPedidos((pedidosActuales) => 
         pedidosActuales.map ((pd) =>
            pd.id === pedidoActualizado.id ? pedidoActualizado : pd
    )
  );

    setPedidoEditando((pedidoActual) => // evita la desincronizacion de la tabla y formulario al cambiar el estado
     pedidoActual && pedidoActual.id === pedidoActualizado.id
      ? pedidoActualizado 
      : pedidoActual
    );
  }catch(error) {
    console.error("Error al cambiar el estado del pedido:", error);
  }
}



  return (
  <>
    <Header/>
    
    <main className="app-main">
      <div className="container-principal">
        <div className="row">
<div className="col-lg-4">
  <PedidoForm
    productos={productos}
    pedidoEditando={pedidoEditando}
    tarifaEnvio={TARIFA_ENVIO}
    onGuardarPedido={manejarGuardarPedido}
    onCancelarEdicion={manejarCancelarEdicion}
                  
  ></PedidoForm>

</div>
<div className="col-lg-8">
  <PedidoTable
    pedidos={pedidos}
    tarifaEnvio={TARIFA_ENVIO}
    onEditarPedido={manejarEditarPedido}
    onEliminarPedido={manejarEliminarPedido}
    onCambiarEstado={manejarCambiarEstado}
  />
</div>    

        </div>
      </div>      
    </main>
    </>
  );
}
export default App;



/* 
      <div className="card">
        <div className="cardHeader">
          Productos cargados
          </div>

      <ul className="ListaGruposProductos">
        {productos.map((producto) => (
          <li key={producto.id} className="itemListaGrupo">
            {producto.nombre} - ${producto.precio}
          </li>
        ))}
      </ul>
      </div>


  const[estadoPrueba, setEstadoPruebas] = useState("Pendiente");

        <h4>Prueba estado Select</h4>
        <p>estado actual: {estadoPrueba}</p>
    
      <EstadoSelect
        estado={estadoPrueba}
        onCambiarEstado={(nuevoEstado) => {
          console.log("Nuevo estado elegido", nuevoEstado);
          setEstadoPruebas(nuevoEstado);
        }
        }     
></EstadoSelect>

  */