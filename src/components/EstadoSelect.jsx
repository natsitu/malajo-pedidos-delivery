
function EstadoSelect ( {estado, onCambiarEstado} ) {


const estados = ["Pendiente", "En preparacion", "Listo", "Entregado"];

const claseEstado = { // para la clase CSS
"Pendiente": "estado-pendiente",
"En preparacion": "estado-preparacion",
"Listo": "estado-listo",
"Entregado": "estado-entregado",
}; 

function handleChange(e) {  // recibe el evento
    const valorElegido = e.target.value; // obtiene el nuevo estado elegido (que es un string)
    onCambiarEstado(valorElegido); // se comunica al componente padre, obtiene el id del respectivo pedido via pedidotable, y termina llamando a actualizarEstadoPedido 
// e.target.value permite obtener el texto html actual con el que el usuario acaba de interactuar
}

return (
    <select className={`estado-select form-select form-select-sm ${claseEstado[estado]}`}
            /* mapea el texto de la claseEstado para que devuelva el respectivo template string. Asi css pueda reconocer la clase y aplicar tal estilo por estado */
        value={estado}
            /* para que el select pueda mostrar la opcion que coincide con el valor*/
        onChange={handleChange}
           /*cuando el usuario elija tal opcion, se ejecuta la funcion handleChange*/
    >

    {estados.map((opcion) => ( // por cada string "opcion" del array "estados", va generar un elemento en option. se recorre el array y se obtiene el string a partir de la lista
        <option key={opcion} value={opcion}> 
            {opcion} 
        </option>
    ))}
    </select>
// option key sirve para identificar internamente, mediante una llave unica, saber cual opcion cambio si la lista se actualiza. 
// es el valor que va a viajar en e.target.value cuando se elija tal opcion.
);

}

export default EstadoSelect;