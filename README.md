# 💘 ITLA Crush

Aplicación web para que los ITLASIANOS publiquen declaraciones de amor, públicas o privadas, con la opción de hacerlo de forma anónima.

**Proyecto final de Programación Web (ITLA)**
Autor: Wandel De Jesus · Matrícula 2025-2056

## Tecnologías
- JavaScript (ES6)
- React 19 con Vite
- React Router
- Firebase Authentication (correo y clave)
- Cloud Firestore (base de datos)

## Funcionalidades
- Leer declaraciones públicas sin iniciar sesión.
- Leer declaraciones privadas (requiere iniciar sesión).
- Crear una cuenta (se guardan: usuario, clave, nombre y apellido).
- Iniciar y cerrar sesión.
- Hacer una confesión de amor:
  - **Destinatario obligatorio**, elegido de un combobox con todos los usuarios registrados. La última opción es **OTRO**, que permite escribir el nombre manualmente.
  - **Declaración pública**: checkbox marcado por defecto. Si se desmarca, solo la ven los usuarios con sesión iniciada.
  - **Anónima**: si se marca, no se guarda ni se muestra el autor. Si no, se muestra su nombre de usuario.
  - **Cuerpo obligatorio**, con máximo de 1000 caracteres.
- La ruta `/nueva` está protegida: sin sesión redirige al login.

## Cómo ejecutarlo
Requiere [Node.js](https://nodejs.org) instalado.

```bash
git clone URL_DE_ESTE_REPOSITORIO
cd itla-crush
npm install
npm run dev
```

Abre http://localhost:5173. El proyecto ya incluye la configuración de Firebase, así que no hay que configurar nada más.

## Usuario de prueba
- Usuario: `profesor`
- Clave: `itla2026`

También puedes crear tu propia cuenta desde **Registrarme**.

## Seguridad
- La clave no se guarda en la base de datos: la maneja Firebase Authentication. En Firestore solo se guardan usuario, nombre, apellido y uid.
- Firebase pide un correo, así que cada usuario se convierte internamente en `usuario@itlacrush.app`. Para el usuario solo existe "usuario y clave".
- Las reglas de Firestore (`firestore.rules`) hacen cumplir la privacidad en el servidor, no solo en la interfaz:
  - Sin sesión solo se pueden leer las declaraciones públicas.
  - Las declaraciones anónimas no guardan quién las escribió.
  - Nadie puede publicar a nombre de otro usuario.
  - El cuerpo es obligatorio y tiene un máximo de 1000 caracteres.
  - Las declaraciones no se pueden editar ni borrar.

## Estructura
```
src/
  firebase.js                  Conexión con Firebase
  context/AuthContext.jsx      Sesión y perfil del usuario
  components/                  Navbar, DeclaracionCard, RutaPrivada
  pages/                       Inicio, Registro, Login, NuevaDeclaracion
  utils/mensajeError.js        Mensajes de error de autenticación
firestore.rules                Reglas de seguridad de Firestore
```