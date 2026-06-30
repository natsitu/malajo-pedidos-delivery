import { productos } from "./data/productos";

function App() {
  return (
    <div className="containerPrincipal">
      <h1 className="titulo">Malajo, Gestión de Pedidos de Delivery</h1>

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
    </div>
  );
}
export default App
