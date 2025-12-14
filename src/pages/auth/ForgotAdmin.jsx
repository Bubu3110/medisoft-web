// ===========================================================
// OLVIDÉ MI CONTRASEÑA (EMPLEADOS MEDISOFT)
// -----------------------------------------------------------
// Esta pantalla forma parte del flujo de acceso interno
// de Medisoft. NO es para clientes, NO es para obras sociales
// ni prepagas: solo para empleados del panel administrativo.
//
// Uso esta pantalla cuando un empleado olvidó su contraseña
// corporativa y necesita iniciar el proceso de recuperación.
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import logoMedisoft from "../../assets/logo-medisoft.png";
import "../../styles/auth/login.css";

// URL del endpoint para recuperar contraseña de empleados
const API_FORGOT_ADMIN_URL = "https://medisoft.com.ar/medisoft_api/api/medisoft_api/forgot_password_usuario.php";

export default function ForgotAdmin() {
  const navigate = useNavigate();

  // -----------------------------------------------------------
  // Estados del formulario
  // -----------------------------------------------------------
  const [email, setEmail] = useState("");           // Correo corporativo ingresado
  const [errorMsg, setErrorMsg] = useState("");     // Mensaje de error
  const [successMsg, setSuccessMsg] = useState(""); // Mensaje de éxito
  const [isSending, setIsSending] = useState(false); // Flag mientras envía

  // -----------------------------------------------------------
  // Manejo del envío del formulario
  // -----------------------------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Limpio mensajes previos
    setErrorMsg("");
    setSuccessMsg("");

    const trimmed = email.trim();

    // Validación: no puede estar vacío
    if (!trimmed) {
      setErrorMsg("Ingresá tu correo corporativo");
      return;
    }

    // Validación básica de formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) {
      setErrorMsg("Email inválido");
      return;
    }

    // -----------------------------------------------------------
    // Llamada a la API real
    // -----------------------------------------------------------
    try {
      setIsSending(true);

      const response = await fetch(API_FORGOT_ADMIN_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data.message || "No se pudo procesar la solicitud");
      }

      // Muestro mensaje de éxito
      setSuccessMsg(
        "Si el correo corresponde a un usuario interno, te vamos a enviar un email con las instrucciones para restablecer tu contraseña."
      );

      // Después de un momento, vuelvo al login administrativo
      setTimeout(() => {
        navigate("/login-admin");
      }, 3000);

    } catch (error) {
      console.error("Error en forgot-admin:", error);
      setErrorMsg(error.message || "Error al procesar la solicitud");
    } finally {
      setIsSending(false);
    }
  };

  // -----------------------------------------------------------
  // Volver al login administrativo
  // -----------------------------------------------------------
  const volverAlLogin = () => {
    navigate("/login-admin");
  };

  // -----------------------------------------------------------
  // Render principal
  // -----------------------------------------------------------
  return (
    <>
      {/* Header general del sitio */}
      <Header />

      <main className="login-page">
        <div className="login-card">
          {/* =====================================================
              LOGO
              ===================================================== */}
          <div className="login-logo-circle">
            <img src={logoMedisoft} alt="Medisoft" className="login-logo" />
          </div>

          {/* =====================================================
              TÍTULO Y SUBTÍTULO
              ===================================================== */}
          <h1 className="login-title">Recuperar acceso interno</h1>
          <p className="login-subtitle">
            Ingresá tu correo corporativo de Medisoft para iniciar el proceso de
            restablecimiento de contraseña.
          </p>

          {/* =====================================================
              FORMULARIO
              ===================================================== */}
          <form className="login-form" onSubmit={handleSubmit}>
            <label className="login-label">
              Correo corporativo
              <input
                type="email"
                className="login-input"
                placeholder="ej: soporte@medisoft.com.ar"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            {/* Mensajes de error o éxito */}
            {errorMsg && <p className="login-error">{errorMsg}</p>}
            {successMsg && <p className="login-success">{successMsg}</p>}

            {/* Botón de envío */}
            <button
              type="submit"
              className="login-button"
              disabled={isSending}
            >
              {isSending ? "Enviando..." : "Enviar instrucciones"}
            </button>
          </form>

          {/* =====================================================
              LINK PARA VOLVER AL LOGIN
              ===================================================== */}
          <button
            type="button"
            className="login-secondary-link"
            onClick={volverAlLogin}
          >
            Volver al inicio de sesión administrativo
          </button>
        </div>
      </main>
    </>
  );
}