export function mensajeError(err) {
  switch (err.code) {
    case "auth/email-already-in-use":
      return "Ese nombre de usuario ya existe.";
    case "auth/weak-password":
      return "La clave debe tener al menos 6 caracteres.";
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Usuario o clave incorrectos.";
    default:
      return "Ocurrió un error. Intenta de nuevo.";
  }
}