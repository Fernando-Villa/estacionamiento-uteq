import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="navbar-mark">U</span>
          UTEQ · Estacionamiento Inteligente
        </div>
        <nav className="navbar-links">
          <NavLink to="/" end className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>
            Inicio
          </NavLink>
          <NavLink to="/estacionamiento" className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}>
            Estacionamiento
          </NavLink>
          <span className="live-pill">
            <span className="live-dot" />
            RTDB en vivo
          </span>
        </nav>
      </div>
    </header>
  );
}
