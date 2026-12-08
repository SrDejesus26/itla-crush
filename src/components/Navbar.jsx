import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, perfil, logout } = useAuth();
  const navigate = useNavigate();

  const salir = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">💘 ITLA Crush</Link>
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/nueva">💌 Nueva declaración</Link>
            <span>@{perfil?.usuario}</span>
            <button onClick={salir}>Cerrar sesión</button>
          </>
        ) : (
          <>
            <Link to="/login">Iniciar sesión</Link>
            <Link to="/registro">Registrarme</Link>
          </>
        )}
      </div>
    </nav>
  );
}