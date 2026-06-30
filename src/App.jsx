import { productos } from "./data/productos";
import Header from "./components/Header";
import "./styles/App.css";

function App() {
  return (
    <>
      <Header/>

      <main className="app-main">
       <div className="containerPrincipal">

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
  
      </main>
    </>
  );
}
export default App



