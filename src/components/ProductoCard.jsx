import { NavLink } from "react-router";

function ProductoCard({ producto, onEliminar, modificarStock, onEditar }) {
  const { nombre, precio, categoria, stock } = producto;

  const estado = stock > 0 ? "Disponible" : "Agotado";

  const formatearPrecio = (precio) => {
    return precio.toLocaleString("es-CO");
  };

  return (
    <article className="producto-card">
      <h2>{nombre}</h2>

      <p>Categoría: {categoria}</p>
      <p>Precio: ${formatearPrecio(precio)}</p>
      <p>Stock: {stock}</p>

      <strong className={stock > 0 ? "disponible" : "agotado"}>
        {estado}
      </strong>

      <br />

      {/* Enlace al detalle (requisito del taller) */}
      <NavLink to={`/productos/${producto.id}`}>
        Ver detalle
      </NavLink>

      <br />
      <br />

      <button onClick={() => onEditar(producto)}>
        Editar
      </button>

      <br />

      <button onClick={() => modificarStock(producto.id, 1)}>
        + Stock
      </button>

      <br />

      <button
        onClick={() => modificarStock(producto.id, -1)}
        disabled={stock === 0}
      >
        - Stock
      </button>

      <br />

      <button onClick={() => onEliminar(producto.id)}>
        Eliminar
      </button>
    </article>
  );
}

export default ProductoCard;