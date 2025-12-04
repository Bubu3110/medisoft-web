// ===========================================================
// OLVIDÉ MI CONTRASEÑA (CLIENTES)
// Versión web basada en la pantalla de Android
// ===========================================================

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import logoMedisoft from "../../assets/logo-medisoft.png";
import "../../styles/auth/login.css";

export default function ForgotCliente() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const isValidEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");

    const trimmed = email.trim();

    if (!trimmed) {
      setErrorMsg("Ingresá el email con el que estás registrado");
      return;
    }

    if (!isValidEmail(trimmed)) {
      setErrorMsg("Email inválido");
      return;
    }

    // 🔹 Por ahora simulamos el envío como en la app Android
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setInfoMsg(
        "Si el email existe en el sistema, te vamos a enviar un correo con los pasos para restablecer tu contraseña."
      );
    }, 1500);
  };

  const volverAlLogin = () => {
    navigate("/login-cliente");
  };

  return (
    <>
      <Header />

      <main className="login-page">
        <div className="login-card">
          {/* Logo redondo */}
          <div className="login-logo-circle">
            <img src={logoMedisoft} alt="Medisoft" className="login-logo" />
          </div>

          <h1 className="login-title">¿Olvidaste tu contraseña?</h1>
          <p className="login-subtitle">
            Ingresá el email con el que estás registrado y, si existe en el
            sistema, te vamos a enviar las instrucciones para restablecer tu
            contraseña.
          </p>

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

            {errorMsg && <p className="login-error">{errorMsg}</p>}
            {infoMsg && (
              <p className="login-subtitle" style={{ marginTop: 4 }}>
                {infoMsg}
              </p>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={isLoading}
            >
              {isLoading ? "Enviando..." : "Enviar instrucciones"}
            </button>
          </form>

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
