import { NavLink } from "react-router-dom";
import "../css/Navbar.css";

function NavBar() {
  const navClass = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <NavLink to="/">Movie App</NavLink>
      </div>
      <div className="navbar-links">
        <NavLink to="/" end className={navClass}>Home</NavLink>
        <NavLink to="/favorites" className={navClass}>Favorites</NavLink>
      </div>
    </nav>
  );
}

export default NavBar;