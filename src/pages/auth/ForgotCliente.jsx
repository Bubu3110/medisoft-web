// ===========================================================
// OLVIDÉ MI CONTRASEÑA (CLIENTES)
// -----------------------------------------------------------
// Esta pantalla permite que un CLIENTE (obra social o prepaga)
// recupere su contraseña.
//
// Flujo:
//  1. El cliente ingresa el email con el que está registrado
//  2. Llamo al endpoint forgot-password.php
//  3. Si existe en la base, el backend envía un email con
//     los pasos para restablecer la contraseña
//  4. Por seguridad, siempre muestro el mismo mensaje
//     (no revelo si el email existe o no)
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import logoMedisoft from "../../assets/logo-medisoft.png";
import "../../styles/auth/login.css";

// URL del endpoint para recuperar contraseña de clientes
const API_FORGOT_URL = "https://medisoft.com.ar/medisoft_api/api/medisoft_api/forgot-password.php";

export default function ForgotCliente() {
  const navigate = useNavigate();

  // -----------------------------------------------------------
  // Estados del formulario
  // -----------------------------------------------------------
  const [email, setEmail] = useState("");         // Correo del cliente
  const [errorMsg, setErrorMsg] = useState("");   // Mensaje de error
  const [infoMsg, setInfoMsg] = useState("");     // Mensaje informativo
  const [isLoading, setIsLoading] = useState(false); // Flag mientras envía

  // -----------------------------------------------------------
  // Validación básica de formato de email
  // -----------------------------------------------------------
  const isValidEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };

  // -----------------------------------------------------------
  // Manejo del envío del formulario
  // -----------------------------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setInfoMsg("");

    const trimmed = email.trim();

    // Validar que ingresó algo
    if (!trimmed) {
      setErrorMsg("Ingresá el email con el que estás registrado");
      return;
    }

    // Validar formato
    if (!isValidEmail(trimmed)) {
      setErrorMsg("Email inválido");
      return;
    }

    // -----------------------------------------------------------
    // Llamada a la API real
    // -----------------------------------------------------------
    try {
      setIsLoading(true);

      const response = await fetch(API_FORGOT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "No se pudo procesar la solicitud");
      }

      // Mensaje genérico por seguridad (no revelo si existe o no)
      setInfoMsg(
        "Si el email existe en el sistema, te vamos a enviar un correo con los pasos para restablecer tu contraseña."
      );

    } catch (error) {
      console.error("Error en forgot-password:", error);
      setErrorMsg(error.message || "Error al procesar la solicitud");
    } finally {
      setIsLoading(false);
    }
  };

  // -----------------------------------------------------------
  // Volver al login del cliente
  // -----------------------------------------------------------
  const volverAlLogin = () => {
    navigate("/login-cliente");
  };

  // -----------------------------------------------------------
  // Render principal
  // -----------------------------------------------------------
  return (
    <>
      {/* Header general de la web */}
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
          <h1 className="login-title">¿Olvidaste tu contraseña?</h1>
          <p className="login-subtitle">
            Ingresá el email con el que estás registrado y, si existe en el
            sistema, te vamos a enviar las instrucciones para restablecer tu
            contraseña.
          </p>

          {/* =====================================================
              FORMULARIO
              ===================================================== */}
          <form className="login-form" onSubmit={handleSubmit}>
            <label className="login-label">
              Correo electrónico registrado
              <input
                type="email"
                className="login-input"
                placeholder="Ej: usuario@empresa.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            {/* Mensajes de error o información */}
            {errorMsg && <p className="login-error">{errorMsg}</p>}
            {infoMsg && (
              <p className="login-success" style={{ marginTop: 4 }}>
                {infoMsg}
              </p>
            )}

            {/* Botón de envío */}
            <button
              type="submit"
              className="login-button"
              disabled={isLoading}
            >
              {isLoading ? "Enviando..." : "Enviar instrucciones"}
            </button>
          </form>

          {/* =====================================================
              LINK PARA VOLVER AL LOGIN
              ===================================================== */}
          <p className="login-register" style={{ marginTop: 16 }}>
            <button
              type="button"
              className="login-register-link"
              onClick={volverAlLogin}
            >
              Volver al inicio de sesión
            </button>
          </p>
        </div>
      </main>
    </>
  );
}