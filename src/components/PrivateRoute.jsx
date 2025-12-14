// ===========================================================
// PRIVATE ROUTE - Protección de rutas privadas
// -----------------------------------------------------------
// Este componente protege las páginas que requieren que el
// usuario esté logueado (portal del cliente).
//
// Cómo funciona:
//  - Busca el token "ms_token" en localStorage
//  - Si existe el token → deja pasar al usuario
//  - Si NO existe → redirige al login de cliente
//
// Lo uso en App.jsx para envolver las rutas del portal:
//   <PrivateRoute>
//     <ClienteDashboard />
//   </PrivateRoute>
//
// Autor: Micaela Bugueyro
// ===========================================================

import React from "react";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  // -----------------------------------------------------------
  // Busco el token que guarda el AuthContext cuando el usuario
  // hace login. Si existe, significa que está autenticado.
  // -----------------------------------------------------------
  const token = localStorage.getItem("ms_token");

  // -----------------------------------------------------------
  // Si no hay token, el usuario no está logueado.
  // Lo redirijo al login de cliente.
  // El "replace" evita que pueda volver atrás con el botón.
  // -----------------------------------------------------------
  if (!token) {
    return <Navigate to="/login-cliente" replace />;
  }

  // -----------------------------------------------------------
  // Si llegó hasta acá es porque tiene token válido.
  // Muestro el contenido de la página protegida (children).
  // -----------------------------------------------------------
  return children;
}