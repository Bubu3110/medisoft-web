// src/context/AuthContext.jsx
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

// 🔹 Endpoint REAL de tu API de login (Hostinger)
const API_LOGIN_URL = "https://api.medisoft.com.ar/login.php";

// Creo el contexto de autenticación
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [cliente, setCliente] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("ms_token"));
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("ms_user");
    const storedCliente = localStorage.getItem("ms_cliente");

    if (storedUser && !user) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("ms_user");
      }
    }

    if (storedCliente && !cliente) {
      try {
        setCliente(JSON.parse(storedCliente));
      } catch {
        localStorage.removeItem("ms_cliente");
      }
    }
  }, [user, cliente]);

  // 👉 Por ahora seguimos con el login "demo" (sin llamar a la API)
  // para que vos puedas terminar toda la web tranquilo.
  const loginCliente = async ({ dniOrEmail, password }) => {
    setIsLoading(true);

    return new Promise((resolve) => {
      setTimeout(() => {
        const fakeUser = {
          id_usuario: 1,
          nombre: "Usuario Demo",
          email: dniOrEmail.includes("@") ? dniOrEmail : "demo@cliente.com",
          dni: dniOrEmail,
          rol: "cliente",
        };

        const fakeCliente = {
          id_cliente: 10,
          razon_social: "Clínica Demo SRL",
          cuit: "30-12345678-9",
          numero_cliente: "0001",
        };

        const fakeToken = "token-demo-medisoft";

        setToken(fakeToken);
        setUser(fakeUser);
        setCliente(fakeCliente);

        localStorage.setItem("ms_token", fakeToken);
        localStorage.setItem("ms_user", JSON.stringify(fakeUser));
        localStorage.setItem("ms_cliente", JSON.stringify(fakeCliente));

        setIsLoading(false);
        resolve({ ok: true });
      }, 800);
    });
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setCliente(null);
    localStorage.removeItem("ms_token");
    localStorage.removeItem("ms_user");
    localStorage.removeItem("ms_cliente");
  };

  const value = {
    user,
    cliente,
    token,
    isLoading,
    isAuthenticated: !!token,
    loginCliente,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth debe usarse dentro de un <AuthProvider>");
  }
  return ctx;
}
