// src/components/PrivateRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

/**
 * PrivateRoute
 *
 * Por ahora es un wrapper simple:
 * - Si hay un "token" en localStorage, deja pasar.
 * - Si no hay token, redirige al login de cliente.
 *
 * Más adelante lo podemos mejorar para distinguir
 * roles (cliente, admin interno, etc.).
 */
export default function PrivateRoute({ children }) {
  // Busco un token guardado (después lo vamos a setear al hacer login)
  const token = localStorage.getItem("medisoft_token");

  if (!token) {
    // Si no está logueado, lo mando al login de cliente
    return <Navigate to="/login-cliente" replace />;
  }

  // Si está autenticado, muestro la página protegida
  return children;
}
