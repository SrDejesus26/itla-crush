import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RutaPrivada({ children }) {
  const { user, cargando } = useAuth();
  if (cargando) return <p className="contenedor">Cargando...</p>;
  return user ? children : <Navigate to="/login" replace />;
}