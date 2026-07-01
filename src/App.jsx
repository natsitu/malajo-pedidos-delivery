import { productos } from "./data/productos";
import { useState } from 'react';
import Header from "./components/Header";
import EstadoSelect from "./components/EstadoSelect";

import "./styles/App.css";

function App() {

const[estadoPrueba, setEstadoPruebas] = useState("Pendiente");

  return (
    <>
      <Header/>
      <main className="app-main">
       <div className="containerPrincipal">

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

  */