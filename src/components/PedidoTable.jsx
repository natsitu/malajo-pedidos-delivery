import productos from "../data/productos";
import EstadoSelect from "./EstadoSelect";

function PedidoTable({pedidos, tarifaEnvio, onEditarPedido, onEliminarPedido, onCambiarEstado}) {
    function buscarProducto(productoId) { // para que la tabla pueda buscar los datos del producto mediante el respectivo id que se este indicando en el pedido
        const producto = productos.find((pd) =>pd.id === productoId);

        if(!producto) {
            return {nombre:"producto no encontrado", precio: 0};
        }

        return producto;
    }
    return ( // creacion de las columnas
    <div className="tabla-contenedor">
        <table className="table table-hover align-middle bg-white"> 
            <thead>
                <tr>
                    <th>Pedido</th>
                    <th>Cliente</th>
                    <th>Entrega</th>
                    <th>Direccion</th>
                    <th>Producto</th>
                    <th>Cantidad</th>
                    <th>Precio</th>
                    <th>Total</th>
                    <th>Especificaciones</th>
                    <th>Estado</th>
                    <th>Accciones</th>                    
                </tr>
            </thead>
                <tbody>
 {pedidos.map((pedido, index) => { // recorre el array (el pedido) uno por uno. En cada vuea el pedido actual con el parametro pedido

        const producto = buscarProducto(pedido.productoId); // busca el producto especifico del pedido, para obtener nombre y precio
        const subtotal = producto.precio * pedido.cantidad; // calcula el total dependiendo de la cantidad del mismo producto
        const envio = pedido.tipoEntrega === "Delivery" ? tarifaEnvio : 0; // identifica si tiene delivery. Si tiene, entonces se aplica la tarifa de envio, sino entonces es 0
        const total = subtotal + envio; // calcula el subtotal del pedido mas el envio
// el return dentro del map se ejecuta una vez por cada pedido, deberia devolver un tr (una fila) completo con sus respectivas celdas (td) ya con sus propios calculos
        return (
            <tr key={pedido.id}> 
            <td>#{index + 1}</td> 
            <td>{pedido.cliente}</td>
            <td>{pedido.tipoEntrega} 
                 {pedido.tipoEntrega === "Delivery" ? 
                    <div className="texto-entrega-envio">+{tarifaEnvio}</div> : null
                 }
            </td>
            <td>{pedido.direccion || "-"}</td>
            <td>{producto.nombre}</td>
            <td>{pedido.cantidad}</td>
            <td>${producto.precio}</td>
            <td>${total}</td>
            <td>{pedido.especificaciones}</td>
            <td>
                <EstadoSelect
                    estado={pedido.estado}
                    onCambiarEstado={(nuevoEstado) => onCambiarEstado(pedido.id, nuevoEstado)}

                    ></EstadoSelect>
            </td>
            <td>
                <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => onEditarPedido(pedido)}>
                    Editar
                </button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => onEliminarPedido(pedido.id)}>
                    Eliminar
                </button>
            </td>
            </tr>
        );
        })}         
                </tbody>
        </table>
    </div>
    );
}


export default PedidoTable;
