import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";

import Navbar from "./components/Navbar";

import Inventario from "./pages/Inventario";
import NuevoProducto from "./pages/NuevoProducto";
import DetalleProducto from "./pages/DetalleProducto";
import Acerca from "./pages/Acerca";
import NoEncontrado from "./pages/NoEncontrado";

import productosIniciales from "./data/productos";

import "./App.css";

function App() {
  // =========================================
  // OBTENER PRODUCTOS
  // =========================================

  function obtenerProductosIniciales() {
    const guardados = localStorage.getItem("inventario");

    if (guardados) {
      try {
        return JSON.parse(guardados);
      } catch (error) {
        console.error("Error al leer el inventario:", error);
        return productosIniciales;
      }
    }

    return productosIniciales;
  }

  const [productos, setProductos] = useState(
    obtenerProductosIniciales
  );

  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [filtroEstado, setFiltroEstado] = useState("Todos");
  const [orden, setOrden] = useState("nombre-az");
  const [productoEditando, setProductoEditando] = useState(null);
  const [mensaje, setMensaje] = useState("");

  // =========================================
  // GUARDAR EN LOCALSTORAGE
  // =========================================

  useEffect(() => {
    localStorage.setItem(
      "inventario",
      JSON.stringify(productos)
    );
  }, [productos]);

  // =========================================
  // ACTUALIZAR PRODUCTO
  // =========================================

  const actualizarProducto = (actualizado) => {
    const nuevaLista = productos.map((producto) =>
      producto.id === actualizado.id
        ? actualizado
        : producto
    );

    setProductos(nuevaLista);
    setProductoEditando(null);
    setMensaje("Producto actualizado correctamente.");

    setTimeout(() => {
      setMensaje("");
    }, 3000);
  };

  // =========================================
  // MODIFICAR STOCK
  // =========================================

  const modificarStock = (id, cambio) => {
    const nuevosProductos = productos.map((producto) => {
      if (producto.id === id) {
        return {
          ...producto,
          stock: Math.max(
            0,
            producto.stock + cambio
          ),
        };
      }

      return producto;
    });

    setProductos(nuevosProductos);
  };

  // =========================================
  // ELIMINAR PRODUCTO
  // =========================================

  const eliminarProducto = (id) => {
    const nuevaLista = productos.filter(
      (producto) => producto.id !== id
    );

    setProductos(nuevaLista);
    setMensaje("Producto eliminado correctamente.");

    setTimeout(() => {
      setMensaje("");
    }, 3000);
  };

  // =========================================
  // AGREGAR PRODUCTO
  // =========================================

  const agregarProducto = (nuevoProducto) => {
    setProductos([
      ...productos,
      nuevoProducto,
    ]);

    setMensaje("Producto agregado correctamente.");

    setTimeout(() => {
      setMensaje("");
    }, 3000);
  };

  // =========================================
  // FILTRAR PRODUCTOS
  // =========================================

  const productosFiltrados = productos.filter(
    (producto) => {
      const coincideNombre = producto.nombre
        .toLowerCase()
        .includes(busqueda.toLowerCase());

      const coincideCategoria =
        categoria === "Todas" ||
        producto.categoria === categoria;

      let coincideEstado = true;

      if (filtroEstado === "Disponibles") {
        coincideEstado = producto.stock > 0;
      }

      if (filtroEstado === "Agotados") {
        coincideEstado = producto.stock === 0;
      }

      return (
        coincideNombre &&
        coincideCategoria &&
        coincideEstado
      );
    }
  );

  // =========================================
  // ORDENAR PRODUCTOS
  // =========================================

  const productosOrdenados = [
    ...productosFiltrados,
  ].sort((a, b) => {
    if (orden === "nombre-az") {
      return a.nombre.localeCompare(b.nombre);
    }

    if (orden === "precio-asc") {
      return a.precio - b.precio;
    }

    if (orden === "precio-desc") {
      return b.precio - a.precio;
    }

    if (orden === "stock-asc") {
      return a.stock - b.stock;
    }

    if (orden === "stock-desc") {
      return b.stock - a.stock;
    }

    return 0;
  });

  // =========================================
  // PRODUCTO MÁS ECONÓMICO
  // =========================================

  const productoEconomico =
    productos.length > 0
      ? productos.reduce(
          (masBarato, actual) =>
            actual.precio < masBarato.precio
              ? actual
              : masBarato
        )
      : null;

  // =========================================
  // PRODUCTO MÁS CARO
  // =========================================

  const productoPremium =
    productos.length > 0
      ? productos.reduce(
          (masCaro, actual) =>
            actual.precio > masCaro.precio
              ? actual
              : masCaro
        )
      : null;

  // =========================================
  // PRODUCTOS AGOTADOS
  // =========================================

  const productosAgotados = productos.filter(
    (producto) => producto.stock === 0
  );

  // =========================================
  // VALOR INVENTARIO
  // =========================================

  const valorInventario = productos.reduce(
    (total, producto) =>
      total +
      producto.precio * producto.stock,
    0
  );

  // =========================================
  // DATOS PARA INICIO
  // =========================================

  const productosRegistrados = productos.length;

  const unidadesDisponibles = productos.reduce(
    (total, producto) =>
      total + producto.stock,
    0
  );

  const productosStockBajo = productos.filter(
    (producto) => producto.stock <= 5
  ).length;

  // =========================================
  // RENDER
  // =========================================

  return (
    <div className="App">

      <Navbar />

      {/* MENSAJE */}
      {mensaje && (
        <div className="mensaje-exito">
          ✓ {mensaje}
        </div>
      )}

      <main className="contenido-principal">

        <Routes>

          {/* =====================================
              INICIO
          ===================================== */}

          <Route
            path="/"
            element={
              <div className="inicio">

                {/* HERO */}
                <section className="hero">

                  <div className="hero-contenido">

                    <span className="hero-etiqueta">
                      TU ESPACIO DE TRABAJO
                    </span>

                    <h1>
                      Tu inventario,
                      <br />
                      en orden.
                    </h1>

                    <p>
                      Consulta productos, actualiza
                      existencias y encuentra cada
                      detalle en un solo lugar.
                    </p>

                    <div className="hero-botones">

                      <Link
                        to="/inventario"
                        className="btn-principal"
                      >
                        Explorar inventario →
                      </Link>

                      <Link
                        to="/nuevo"
                        className="btn-secundario"
                      >
                        + Nuevo producto
                      </Link>

                    </div>

                  </div>

                </section>

                {/* ESTADÍSTICAS */}
                <section className="estadisticas">

                  <div className="estadistica">

                    <span className="estadistica-numero">
                      {productosRegistrados}
                    </span>

                    <span className="estadistica-texto">
                      Productos registrados
                    </span>

                  </div>

                  <div className="estadistica">

                    <span className="estadistica-numero">
                      {unidadesDisponibles}
                    </span>

                    <span className="estadistica-texto">
                      Unidades disponibles
                    </span>

                  </div>

                  <div className="estadistica">

                    <span className="estadistica-numero">
                      {productosStockBajo}
                    </span>

                    <span className="estadistica-texto">
                      Productos con stock bajo
                    </span>

                  </div>

                </section>

              </div>
            }
          />

          {/* =====================================
              INVENTARIO
          ===================================== */}

          <Route
            path="/inventario"
            element={
              <Inventario
                productos={productos}
                busqueda={busqueda}
                setBusqueda={setBusqueda}
                categoria={categoria}
                setCategoria={setCategoria}
                filtroEstado={filtroEstado}
                setFiltroEstado={setFiltroEstado}
                orden={orden}
                setOrden={setOrden}
                mensaje={mensaje}
                productosOrdenados={productosOrdenados}
                productosFiltrados={productosFiltrados}
                productoEconomico={productoEconomico}
                productoPremium={productoPremium}
                productosAgotados={productosAgotados}
                valorInventario={valorInventario}
                eliminarProducto={eliminarProducto}
                modificarStock={modificarStock}
                setProductoEditando={setProductoEditando}
              />
            }
          />

          {/* =====================================
              NUEVO PRODUCTO
          ===================================== */}

          <Route
            path="/nuevo"
            element={
              <NuevoProducto
                onAgregar={agregarProducto}
                onActualizar={actualizarProducto}
                productoEditando={productoEditando}
              />
            }
          />

          {/* =====================================
              DETALLE
          ===================================== */}

          <Route
            path="/productos/:id"
            element={
              <DetalleProducto
                productos={productos}
              />
            }
          />

          {/* =====================================
              ACERCA
          ===================================== */}

          <Route
            path="/acerca"
            element={<Acerca />}
          />

          {/* =====================================
              404
          ===================================== */}

          <Route
            path="*"
            element={<NoEncontrado />}
          />

        </Routes>

      </main>

    </div>
  );
}

export default App;