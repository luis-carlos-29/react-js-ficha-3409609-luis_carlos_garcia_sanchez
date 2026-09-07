import ProductoCard from "../components/ProductoCard";

function Inventario({
  productos,
  busqueda,
  setBusqueda,
  categoria,
  setCategoria,
  filtroEstado,
  setFiltroEstado,
  orden,
  setOrden,
  mensaje,
  productosOrdenados,
  productosFiltrados,
  productoEconomico,
  productoPremium,
  productosAgotados,
  valorInventario,
  eliminarProducto,
  modificarStock,
  setProductoEditando,
}) {
  return (
    <div>
      <h1>Inventario</h1>
      {mensaje && <p>{mensaje}</p>}

      {/* Indicadores */}
      <div className="indicadores">
        <div className="indicador">
          <h3>Productos registrados</h3>
          <p>{productos.length}</p>
        </div>
        <div className="indicador">
          <h3>Productos agotados</h3>
          <p>{productosAgotados.length}</p>
        </div>
        <div className="indicador">
          <h3>Valor total del inventario</h3>
          <p>${valorInventario.toLocaleString("es-CO")}</p>
        </div>
      </div>

      {/* Controles */}
      <div className="controles">
        <input
          type="text"
          placeholder="Buscar producto..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          <option value="Todas">Todas</option>
          <option value="Perifericos">Periféricos</option>
          <option value="Pantallas">Pantallas</option>
          <option value="Audio">Audio</option>
          <option value="Almacenamiento">Almacenamiento</option>
          <option value="Componentes">Componentes</option>
          <option value="Mobiliario">Mobiliario</option>
        </select>

        <select
          value={filtroEstado}
          onChange={(e) => setFiltroEstado(e.target.value)}
        >
          <option value="Todos">Todos</option>
          <option value="Disponibles">Disponibles</option>
          <option value="Agotados">Agotados</option>
        </select>

        <select value={orden} onChange={(e) => setOrden(e.target.value)}>
          <option value="nombre-az">Nombre A-Z</option>
          <option value="precio-asc">Precio menor a mayor</option>
          <option value="precio-desc">Precio mayor a menor</option>
          <option value="stock-asc">Stock menor a mayor</option>
          <option value="stock-desc">Stock mayor a menor</option>
        </select>

        <button
          className="btn-limpiar"
          onClick={() => {
            setBusqueda("");
            setCategoria("Todas");
            setFiltroEstado("Todos");
            setOrden("nombre-az");
          }}
        >
          Limpiar filtros
        </button>
      </div>

      <p className="contador">
        Productos encontrados: {productosFiltrados.length}
      </p>

      {/* Destacados */}
      {productos.length > 0 && (
        <div className="destacados">
          <div className="destacado economico">
            <h3>Producto económico</h3>
            <p>
              <strong>{productoEconomico.nombre}</strong>
            </p>
            <p>${productoEconomico.precio.toLocaleString("es-CO")}</p>
          </div>

          <div className="destacado premium">
            <h3>Producto premium</h3>
            <p>
              <strong>{productoPremium.nombre}</strong>
            </p>
            <p>${productoPremium.precio.toLocaleString("es-CO")}</p>
          </div>
        </div>
      )}

      {productosFiltrados.length === 0 && (
        <p>No se encontraron productos.</p>
      )}

      <div className="catalogo">
        {productosOrdenados.map((producto) => (
          <ProductoCard
            key={producto.id}
            producto={producto}
            onEliminar={eliminarProducto}
            modificarStock={modificarStock}
            onEditar={setProductoEditando}
          />
        ))}
      </div>
    </div>
  );
}

export default Inventario;