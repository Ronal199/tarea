import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <h1>Gestor de Tareas</h1>
      <nav className="nav-links">
        <Link to="/">Tareas</Link>
        <Link to="/create">Nueva Tarea</Link>
      </nav>
    </header>
  );
}

export default Header;