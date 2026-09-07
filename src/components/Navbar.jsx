import { NavLink } from "react-router";
import "./Navbar.css"; // opcional, puedes crear estilos después

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" end>
        Inicio
      </NavLink>
      <NavLink to="/inventario">Inventario</NavLink>
      <NavLink to="/nuevo">Nuevo producto</NavLink>
      <NavLink to="/acerca">Acerca</NavLink>
    </nav>
  );
}

export default Navbar;