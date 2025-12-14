// ===========================================================
// ARCHIVO: main.jsx
// Punto de entrada de toda la aplicación React.
// Acá monto el árbol principal, activo el router y
// envuelvo la app con el proveedor global de autenticación.
// ===========================================================

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";
import "./styles/global.css";

// Importo el AuthProvider, que maneja sesión del cliente
// o del usuario interno (empleado) según el portal.
import { AuthProvider } from "./context/AuthContext.jsx";

// Renderizo la app dentro del div #root que tengo en index.html
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* Habilito React Router para navegación SPA 
        basename="/web" es necesario porque la app está en medisoft.com.ar/web/
    */}
    <BrowserRouter basename="/web">

      {/* Envolví toda la aplicación dentro de AuthProvider para:
          - compartir estado de autenticación
          - validar si hay sesión activa
          - proteger rutas privadas
          - acceder al usuario logueado desde cualquier componente
      */}
      <AuthProvider>
        <App />
      </AuthProvider>

    </BrowserRouter>
  </React.StrictMode>
);