import { Routes, Route, Link } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Registro from "./pages/Registro";
import Login from "./pages/Login";

function InicioTemporal() {
  const { perfil, logout } = useAuth();
  return (
    <div style={{ maxWidth: 400, margin: "40px auto", padding: 16 }}>
      <h1>ITLA Crush</h1>
      {perfil ? (
        <>
          <p>Sesión iniciada como <b>{perfil.usuario}</b></p>
          <button onClick={logout}>Cerrar sesión</button>
        </>
      ) : (
        <p>
          <Link to="/login">Iniciar sesión</Link> · <Link to="/registro">Registrarme</Link>
        </p>
      )}
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<InicioTemporal />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}