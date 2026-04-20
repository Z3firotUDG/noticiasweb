import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkStyle = {
    padding: "10px 15px",
    textDecoration: "none",
    color: "#333",
    fontWeight: "500",
  };

  const activeStyle = {
    color: "#007bff",
    borderBottom: "2px solid #007bff",
  };

  return (
    <nav
      style={{
        display: "flex",
        gap: "10px",
        padding: "10px 20px",
        borderBottom: "1px solid #ccc",
      }}
    >
      <NavLink to="/" style={linkStyle} activeStyle={activeStyle}>
        Inicio
      </NavLink>
      <NavLink to="/categoria/politica" style={linkStyle} activeStyle={activeStyle}>
        Política
      </NavLink>
      <NavLink to="/categoria/economia" style={linkStyle} activeStyle={activeStyle}>
        Economía
      </NavLink>
      <NavLink to="/categoria/deportes" style={linkStyle} activeStyle={activeStyle}>
        Deportes
      </NavLink>
      <NavLink to="/categoria/cultura" style={linkStyle} activeStyle={activeStyle}>
        Cultura
      </NavLink>
      <NavLink to="/categoria/tecnologia" style={linkStyle} activeStyle={activeStyle}>
        Tecnología
      </NavLink>
      <NavLink to="/categoria/opinion" style={linkStyle} activeStyle={activeStyle}>
        Opinión
      </NavLink>
    </nav>
  );
}
