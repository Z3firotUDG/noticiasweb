import { Outlet, Link } from "react-router-dom";
import "./index.css";


export default function MainLayout() {
  return (
    <div className="main-layout">
      <header>
        <nav className="navbar">
          <img src="/logo.png" alt="Logo" className="logo" />
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/categoria/politica">Política</Link></li>
            <li><Link to="/categoria/economia">Economía</Link></li>
            <li><Link to="/categoria/deportes">Deportes</Link></li>
          </ul>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>© 2026 Mi Sitio de Noticias</p>
      </footer>
    </div>
  );
}
