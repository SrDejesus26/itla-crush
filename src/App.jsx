import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import RutaPrivada from "./components/RutaPrivada";
import Inicio from "./pages/Inicio";
import Registro from "./pages/Registro";
import Login from "./pages/Login";
import NuevaDeclaracion from "./pages/NuevaDeclaracion";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/nueva"
          element={
            <RutaPrivada>
              <NuevaDeclaracion />
            </RutaPrivada>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}