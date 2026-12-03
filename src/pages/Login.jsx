import { useState } from "react";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup 
} from "firebase/auth";
import { auth, googleProvider } from "../firebase/config";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ message: "", type: "" });
  const navigate = useNavigate();

  const traducirErrorFirebase = (code) => {
    switch (code) {
      case "auth/invalid-credential":
      case "auth/user-not-found":
      case "auth/wrong-password":
        return "Correo o contraseña incorrectos.";
      case "auth/email-already-in-use":
        return "Este correo ya está registrado. Intenta iniciar sesión.";
      case "auth/weak-password":
        return "La contraseña debe tener al menos 6 caracteres.";
      case "auth/popup-closed-by-user":
        return "Se cerró la ventana de inicio de sesión con Google.";
      default:
        return "Ocurrió un error al autenticar. Intenta nuevamente.";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert({ message: "", type: "" });
    setLoading(true);

    try {
      if (isRegisterMode) {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
        setAlert({ message: "¡Cuenta creada con éxito! Redirigiendo...", type: "success" });
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
        setAlert({ message: "¡Bienvenido de nuevo! Redirigiendo...", type: "success" });
      }
      navigate("/inicio");
    } catch (error) {
      setAlert({ message: traducirErrorFirebase(error.code), type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setAlert({ message: "", type: "" });
    setLoading(true);

    try {
      await signInWithPopup(auth, googleProvider);
      setAlert({ message: "¡Autenticación con Google exitosa!", type: "success" });
      navigate("/inicio");
    } catch (error) {
      setAlert({ message: traducirErrorFirebase(error.code), type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsRegisterMode(!isRegisterMode);
    setAlert({ message: "", type: "" });
  };

  return (
    <div 
      className="relative min-h-screen flex items-center justify-center p-5 font-sans antialiased bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('https://plus.unsplash.com/premium_photo-1683121952286-9d96ca422239?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D    ')`
      }}
    >
      {/* Overlay oscuro con ligero desenfoque para resaltar el formulario */}
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"></div>

      {/* Tarjeta de Login */}
      <div className="relative z-10 bg-white/95 backdrop-blur-md w-full max-w-md p-8 sm:p-10 rounded-2xl shadow-2xl border border-white/20">
        {/* Encabezado / Marca */}
        <div className="text-center mb-6">
          <h1 className="text-blue-600 text-3xl font-extrabold tracking-tight">
            🛍️ TiendaStore
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {isRegisterMode 
              ? "Crea tu cuenta gratis en TiendaStore" 
              : "Ingresa a tu cuenta para comprar"}
          </p>
        </div>

        {/* Alerta de errores o éxito */}
        {alert.message && (
          <div
            className={`p-3 rounded-lg text-sm mb-4 border ${
              alert.type === "error"
                ? "bg-red-50 text-red-600 border-red-200"
                : "bg-green-50 text-green-600 border-green-200"
            }`}
          >
            {alert.message}
          </div>
        )}

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-1.5">
              Correo electrónico
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="cliente@ejemplo.com"
              required
              disabled={loading}
              className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-colors disabled:bg-gray-50"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-900 mb-1.5">
              Contraseña
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              minLength={6}
              required
              disabled={loading}
              className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-colors disabled:bg-gray-50"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-lg text-base transition-colors cursor-pointer shadow-md"
          >
            {loading 
              ? "Procesando..." 
              : isRegisterMode 
                ? "Crear Cuenta" 
                : "Iniciar Sesión"}
          </button>
        </form>

        {/* Separador */}
        <div className="relative flex py-6 items-center">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="flex-shrink mx-3 text-gray-500 text-xs uppercase tracking-wider">
            o continúa con
          </span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Botón de Google con SVG integrado */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full py-2.5 px-4 bg-white hover:bg-gray-50 disabled:bg-gray-100 text-gray-900 font-semibold border border-gray-300 rounded-lg text-sm flex justify-center items-center gap-2.5 transition-colors cursor-pointer shadow-sm"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          Google
        </button>

        {/* Alternar Login / Registro */}
        <div className="text-center mt-6 text-sm text-gray-500">
          <span>
            {isRegisterMode 
              ? "¿Ya tienes una cuenta?" 
              : "¿No tienes cuenta en TiendaStore?"}
          </span>
          <button
            type="button"
            onClick={toggleMode}
            className="text-blue-600 hover:text-blue-700 font-semibold cursor-pointer ml-1"
          >
            {isRegisterMode ? "Inicia sesión" : "Regístrate aquí"}
          </button>
        </div>
      </div>
    </div>
  );
}
