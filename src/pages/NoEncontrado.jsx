import { NavLink } from "react-router";

function NoEncontrado() {
  return (
    <section>
      <h1>404 - Página no encontrada</h1>
      <p>La ruta que intentaste abrir no existe.</p>
      <NavLink to="/">Volver al Inicio</NavLink>
    </section>
  );
}

export default NoEncontrado;