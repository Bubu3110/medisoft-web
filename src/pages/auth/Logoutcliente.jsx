// ===========================================================
// LOGOUT CLIENTE - Pantalla de despedida
// -----------------------------------------------------------
// Esta pantalla se muestra cuando el cliente cierra sesión.
// Es igual a la de la app Android: logo de Medisoft con un
// mensaje de agradecimiento.
//
// Después de unos segundos (o al hacer clic), redirige al
// inicio de la web.
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logoMedisoft from "../../assets/logo-medisoft.png";
import "../../styles/auth/logout.css";

export default function LogoutCliente() {
  const navigate = useNavigate();

  // -----------------------------------------------------------
  // Al montar el componente, limpio la sesión y después de
  // 4 segundos redirijo al inicio
  // -----------------------------------------------------------
  useEffect(() => {
    // Limpio los datos de sesión del cliente
    localStorage.removeItem("ms_token");
    localStorage.removeItem("ms_user");

    // Después de 4 segundos, voy al inicio
    const timer = setTimeout(() => {
      navigate("/");
    }, 4000);

    // Limpio el timer si el componente se desmonta
    return () => clearTimeout(timer);
  }, [navigate]);

  // -----------------------------------------------------------
  // Si el usuario hace clic, va directo al inicio
  // -----------------------------------------------------------
  const irAlInicio = () => {
    navigate("/");
  };

  // -----------------------------------------------------------
  // Render principal
  // -----------------------------------------------------------
  return (
    <main className="logout-page" onClick={irAlInicio}>
      <div className="logout-container">
        {/* Logo de Medisoft en círculo */}
        <div className="logout-logo-circle">
          <img src={logoMedisoft} alt="Medisoft" className="logout-logo" />
        </div>

        {/* Mensaje de agradecimiento */}
        <h1 className="logout-title">Gracias por utilizar Medisoft</h1>
        <p className="logout-subtitle">Tu sesión se cerró correctamente.</p>

        {/* Links de contacto */}
        <div className="logout-links">
          <a href="https://www.medisoft.com.ar" className="logout-link">
            www.medisoft.com.ar
          </a>
          <a href="mailto:soporte@medisoft.com.ar" className="logout-link">
            soporte@medisoft.com.ar
          </a>
        </div>

        {/* Texto pequeño */}
        <p className="logout-hint">Tocá en cualquier lugar para volver al inicio</p>
      </div>
    </main>
  );
}