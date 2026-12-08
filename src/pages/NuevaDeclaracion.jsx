import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { addDoc, collection, getDocs, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

export default function NuevaDeclaracion() {
  const { user, perfil } = useAuth();
  const navigate = useNavigate();
  const [usuarios, setUsuarios] = useState([]);
  const [destinatario, setDestinatario] = useState("");
  const [cuerpo, setCuerpo] = useState("");
  const [publica, setPublica] = useState(true);
  const [anonima, setAnonima] = useState(false);
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [otro, setOtro] = useState("");

  useEffect(() => {
    getDocs(collection(db, "usuarios"))
      .then((snap) => setUsuarios(snap.docs.map((d) => d.data())))
      .catch(() => setError("No se pudo cargar la lista de usuarios."));
  }, []);

  const enviar = async (e) => {
    e.preventDefault();
    setError("");

    const destinatarioFinal = destinatario === "OTRO" ? otro.trim() : destinatario;
    if (!destinatarioFinal) {
      setError(destinatario === "OTRO" ? "Escribe el nombre de tu crush." : "Elige un destinatario.");
      return;
    }
    if (!cuerpo.trim()) {
      setError("Escribe tu declaración.");
      return;
    }

    setEnviando(true);
    try {
      await addDoc(collection(db, "declaraciones"), {
        autorUid: anonima ? null : user.uid,
        autorUsuario: anonima ? null : perfil?.usuario ?? null,
        anonima,
        publica,
        destinatario: destinatarioFinal,
        cuerpo: cuerpo.trim(),
        fecha: serverTimestamp(),
      });
      navigate("/");
    } catch {
      setError("No se pudo publicar. Intenta de nuevo.");
      setEnviando(false);
    }
  };

  return (
    <main className="contenedor">
      <h1>Nueva declaración</h1>
      <form onSubmit={enviar} className="form">
        <label>
          Destinatario
          <select value={destinatario} onChange={(e) => setDestinatario(e.target.value)}>
            <option value="">Selecciona un destinatario</option>
            {usuarios.map((u) => (
              <option key={u.uid} value={`${u.nombre} ${u.apellido}`}>
                {u.nombre} {u.apellido} (@{u.usuario})
              </option>
            ))}
            <option value="OTRO">OTRO</option>
          </select>
        </label>
        {destinatario === "OTRO" && (
          <input
            placeholder="Escribe el nombre de tu crush"
            maxLength={60}
            value={otro}
            onChange={(e) => setOtro(e.target.value)}
          />
        )}


        <label>
          Tu declaración
          <textarea
            rows={6}
            maxLength={1000}
            placeholder="Escribe aquí lo que sientes..."
            value={cuerpo}
            onChange={(e) => setCuerpo(e.target.value)}
          />
        </label>

        <label className="check">
          <input type="checkbox" checked={publica} onChange={(e) => setPublica(e.target.checked)} />
          Declaración pública (visible para todos)
        </label>

        <label className="check">
          <input type="checkbox" checked={anonima} onChange={(e) => setAnonima(e.target.checked)} />
          Publicar de forma anónima
        </label>

        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={enviando}>
          {enviando ? "Publicando..." : "Publicar declaración"}
        </button>
      </form>
    </main>
  );
}