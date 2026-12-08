import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { mensajeError } from "../utils/mensajeError";

export default function Registro() {
  const { registrar } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ usuario: "", clave: "", nombre: "", apellido: "" });
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setError("");

    if (!/^[a-zA-Z0-9_-]{3,20}$/.test(form.usuario.trim())) {
      setError("El usuario debe tener de 3 a 20 caracteres: letras, números, guion o guion bajo.");
      return;
    }
    if (!form.nombre.trim() || !form.apellido.trim()) {
      setError("Nombre y apellido son obligatorios.");
      return;
    }

    setEnviando(true);
    try {
      await registrar(form);
      navigate("/");
    } catch (err) {
      setError(mensajeError(err));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", padding: 16 }}>
      <h2>Crear cuenta</h2>
      <form onSubmit={enviar} style={{ display: "grid", gap: 10 }}>
        <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={cambiar} required />
        <input name="apellido" placeholder="Apellido" value={form.apellido} onChange={cambiar} required />
        <input name="usuario" placeholder="Usuario" value={form.usuario} onChange={cambiar} required />
        <input name="clave" type="password" placeholder="Clave (mínimo 6 caracteres)" value={form.clave} onChange={cambiar} minLength={6} required />
        {error && <p style={{ color: "crimson", margin: 0 }}>{error}</p>}
        <button type="submit" disabled={enviando}>
          {enviando ? "Creando..." : "Registrarme"}
        </button>
      </form>
      <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
    </div>
  );
}