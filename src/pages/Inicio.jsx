import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import DeclaracionCard from "../components/DeclaracionCard";

export default function Inicio() {
  const { user, cargando } = useAuth();
  const [declaraciones, setDeclaraciones] = useState([]);
  const [cargandoDatos, setCargandoDatos] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (cargando) return;

    const base = collection(db, "declaraciones");
    // Sin sesión: solo públicas. Con sesión: todas.
    const q = user ? base : query(base, where("publica", "==", true));

    const cancelar = onSnapshot(
      q,
      (snap) => {
        const lista = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        lista.sort(
          (a, b) =>
            (b.fecha?.toMillis?.() ?? Date.now()) -
            (a.fecha?.toMillis?.() ?? Date.now())
        );
        setDeclaraciones(lista);
        setError("");
        setCargandoDatos(false);
      },
      () => {
        setError("No se pudieron cargar las declaraciones.");
        setCargandoDatos(false);
      }
    );

    return cancelar;
  }, [user, cargando]);

  return (
    <main className="contenedor">
      <h1>Declaraciones de amor</h1>
      {!user && (
        <p className="aviso">
          Inicia sesión para ver también las declaraciones privadas.
        </p>
      )}
      {error && <p className="error">{error}</p>}
      {cargandoDatos && !error && <p>Cargando...</p>}
      {!cargandoDatos && !error && declaraciones.length === 0 && (
        <p>Aún no hay declaraciones.</p>
      )}
      {declaraciones.map((d) => (
        <DeclaracionCard key={d.id} d={d} />
      ))}
    </main>
  );
}