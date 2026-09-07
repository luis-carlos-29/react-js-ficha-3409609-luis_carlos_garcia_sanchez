import { useParams, NavLink } from "react-router";

function DetalleProducto({ productos }) {
  const { id } = useParams();

  const producto = productos.find(
    (item) => String(item.id) === id
  );

  if (!producto) {
    return (
      <section>
        <p>Producto no encontrado</p>
        <NavLink to="/inventario">Volver al inventario</NavLink>
      </section>
    );
  }

  return (
    <section>
      <h1>{producto.nombre}</h1>
      <p>Precio: ${producto.precio.toLocaleString("es-CO")}</p>
      <p>Stock: {producto.stock}</p>
      <p>Categoría: {producto.categoria}</p>
      <p>
        Estado:{" "}
        {producto.stock > 0 ? "Disponible" : "Agotado"}
      </p>
      <br />
      <NavLink to="/inventario">← Volver al inventario</NavLink>
    </section>
  );
}

export default DetalleProducto;