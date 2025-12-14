// src/context/AuthContext.jsx
//
// En este archivo defino el contexto de autenticación de la
// versión web de Medisoft.
//
// Desde acá administro la sesión del portal de clientes:
//  - Login de usuarios que trabajan en las prepagas y obras sociales
//    (es decir, los clientes de Medisoft).
//  - Datos del usuario que se loguea.
//  - Datos de la prepaga / obra social (cliente).
//  - Token de autenticación para futuras llamadas a la API.
//
// Autor: Micaela Bugueyro

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

/**
 * ===========================================================
 *  CONFIGURACIÓN DE LA API MEDISOFT (HOSTINGER)
 * ===========================================================
 *
 * Uso la misma carpeta donde tengo los scripts PHP de la API.
 */
const API_BASE_URL =
  "https://medisoft.com.ar/medisoft_api/api/medisoft_api";

// Endpoint real de login para los clientes (prepagas / obras sociales).
// Uso login.php que es el mismo que usa la app Android.
const API_LOGIN_URL = `${API_BASE_URL}/login.php`;

// Creo el contexto de autenticación que voy a usar en toda la app React.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Acá guardo los datos del usuario que se loguea en el portal web.
  const [user, setUser] = useState(null);

  // Acá guardo los datos de la empresa cliente:
  // la prepaga u obra social que contrató Medisoft.
  const [cliente, setCliente] = useState(null);

  // Acá guardo el token de sesión (si existe) recuperándolo
  // desde localStorage al iniciar.
  const [token, setToken] = useState(() => localStorage.getItem("ms_token"));

  // Flag para saber si estoy realizando una operación de login
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Al montar el proveedor, intento restaurar la sesión
   * desde el localStorage.
   */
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

  // =========================================================
  // LOGIN REAL DEL CLIENTE CONTRA LA API PHP
  // =========================================================
  //
  // Esta función la llamo desde LoginCliente.jsx.
  // Recibe:
  //  - dniOrEmail → el usuario puede entrar con CUIT o con email
  //  - password  → la contraseña que definió al registrarse
  //
  const loginCliente = async ({ dniOrEmail, password }) => {
    setIsLoading(true);

    try {
      const response = await fetch(API_LOGIN_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          // Estos campos coinciden con lo que espera login.php
          usuario: dniOrEmail,
          password: password,
        }),
      });

      // Intento parsear el cuerpo como JSON
      const data = await response.json().catch(() => null);

      // Si el HTTP no es 2xx, tomo el mensaje del backend
      if (!response.ok) {
        const msg =
          (data && (data.error || data.message)) ||
          "Error al conectar con el servidor de Medisoft.";
        throw new Error(msg);
      }

      // Si la API devuelve ok = false, también es un error
      if (data && data.ok === false) {
        const msg = data.message || "No se pudo iniciar sesión.";
        throw new Error(msg);
      }

      /**
       * Mapeo la respuesta del login.php a los objetos del contexto.
       * 
       * login.php devuelve:
       * {
       *   ok: true,
       *   data: {
       *     token: "...",
       *     usuario: { id, nombre, email, cuit, ... }
       *   }
       * }
       */
      const tokenFromApi = data.data?.token || data.token || "token-sin-definir";
      const userFromApi = data.data?.usuario || data.usuario || data.user || null;

      // Si no vino el usuario, es un error
      if (!userFromApi) {
        throw new Error(
          "La API no devolvió los datos del usuario. Revisá la respuesta de login.php."
        );
      }

      // Armo el objeto cliente a partir de los datos del usuario
      // (en este caso, el usuario ES el cliente)
      const clienteFromApi = {
        id: userFromApi.id,
        razon_social: userFromApi.nombre || userFromApi.razon_social || '',
        nombre_fantasia: userFromApi.nombre_fantasia || '',
        email: userFromApi.email || '',
        cuit: userFromApi.cuit || '',
        telefono: userFromApi.telefono || '',
        plan_actual: userFromApi.plan || 'start',
        estado: userFromApi.estado || 'pendiente',
      };

      // Guardo los datos en estado (contexto de React)
      setUser(userFromApi);
      setCliente(clienteFromApi);
      setToken(tokenFromApi);

      // Persisto en localStorage para mantener la sesión
      localStorage.setItem("ms_token", tokenFromApi);
      localStorage.setItem("ms_user", JSON.stringify(userFromApi));
      localStorage.setItem("ms_cliente", JSON.stringify(clienteFromApi));

      return { ok: true };
    } catch (error) {
      // Si falla, limpio la sesión
      setUser(null);
      setCliente(null);
      setToken(null);
      localStorage.removeItem("ms_token");
      localStorage.removeItem("ms_user");
      localStorage.removeItem("ms_cliente");

      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // =========================================================
  // LOGOUT
  // =========================================================
  const logout = () => {
    setToken(null);
    setUser(null);
    setCliente(null);
    localStorage.removeItem("ms_token");
    localStorage.removeItem("ms_user");
    localStorage.removeItem("ms_cliente");
  };

  // Objeto que expongo a través del contexto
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

// Hook para usar el contexto en cualquier componente
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth debe usarse dentro de un <AuthProvider>");
  }
  return ctx;
}