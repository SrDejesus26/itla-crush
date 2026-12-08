import { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

const AuthContext = createContext(null);

// Firebase Auth pide correo, así que el "usuario" se convierte en uno interno
const aEmail = (usuario) => usuario.trim().toLowerCase() + "@itlacrush.app";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [perfil, setPerfil] = useState(null);
  const [cargando, setCargando] = useState(true);
  const registrando = useRef(false);

  useEffect(() => {
    const cancelar = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (!u) {
        setPerfil(null);
      } else if (!registrando.current) {
        const snap = await getDoc(doc(db, "usuarios", u.uid));
        setPerfil(snap.exists() ? snap.data() : null);
      }
      setCargando(false);
    });
    return cancelar;
  }, []);

  const registrar = async ({ usuario, clave, nombre, apellido }) => {
    registrando.current = true;
    try {
      const cred = await createUserWithEmailAndPassword(auth, aEmail(usuario), clave);
      const datos = {
        uid: cred.user.uid,
        usuario: usuario.trim().toLowerCase(),
        nombre: nombre.trim(),
        apellido: apellido.trim(),
      };
      await setDoc(doc(db, "usuarios", cred.user.uid), datos);
      setPerfil(datos);
    } finally {
      registrando.current = false;
    }
  };

  const login = (usuario, clave) =>
    signInWithEmailAndPassword(auth, aEmail(usuario), clave);

  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider value={{ user, perfil, cargando, registrar, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);