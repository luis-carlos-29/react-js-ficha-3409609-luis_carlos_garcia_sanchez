import { useNavigate } from "react-router";
import FormularioProducto from "../components/FormularioProducto";

function NuevoProducto({ onAgregar, onActualizar, productoEditando }) {
  const navigate = useNavigate();

  const handleAgregar = (producto) => {
    onAgregar(producto);
    navigate("/inventario"); // después de guardar va al inventario
  };

  const handleActualizar = (producto) => {
    onActualizar(producto);
    navigate("/inventario");
  };

  return (
    <section>
      <h1>{productoEditando ? "Editar producto" : "Nuevo producto"}</h1>
      <FormularioProducto
        onAgregar={handleAgregar}
        onActualizar={handleActualizar}
        productoEditando={productoEditando}
      />
    </section>
  );
}

export default NuevoProducto;