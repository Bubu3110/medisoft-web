// src/pages/auth/LoginCliente.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import logoMedisoft from "../../assets/logo-medisoft.png";
import "../../styles/auth/login.css";
import { useAuth } from "../../context/AuthContext";

export default function LoginCliente() {
  const { loginCliente, isLoading } = useAuth();
  const navigate = useNavigate();

  const [dniOrEmail, setDniOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!dniOrEmail.trim()) {
      setErrorMsg("Ingresá tu DNI o correo electrónico");
      return;
    }

    if (!password.trim()) {
      setErrorMsg("Ingresá tu contraseña");
      return;
    }

    try {
      await loginCliente({ dniOrEmail, password });
      // Si el login fue exitoso → voy al portal cliente
      navigate("/cliente");
    } catch (error) {
      setErrorMsg(error.message || "Error al iniciar sesión");
    }
  };

  const handleForgotPassword = () => {
    // Ahora lo llevamos a la pantalla específica de recuperación de contraseña
    navigate("/cliente/olvide-password");
  };

  const irARegistro = () => {
    navigate("/registro-cliente");
  };

  return (
    <>
      <Header />

      <main className="login-page">
        <div className="login-card">
          {/* Logo redondo con zoom suave */}
          <div className="login-logo-circle">
            <img src={logoMedisoft} alt="Medisoft" className="login-logo" />
          </div>

          <h1 className="login-title">Iniciar sesión</h1>
          <p className="login-subtitle">
            Accedé al portal web de Medisoft para ver tus facturas, pagos e
            incidentes.
          </p>

          <form className="login-form" onSubmit={handleSubmit}>
            <label className="login-label">
              DNI o correo electrónico
              <input
                type="text"
                className="login-input"
                placeholder="Ej: 44111222 o usuario@empresa.com"
                value={dniOrEmail}
                onChange={(e) => setDniOrEmail(e.target.value)}
              />
            </label>

            <label className="login-label">
              Contraseña
              <input
                type="password"
                className="login-input"
                placeholder="Ingresá tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>

            {errorMsg && <p className="login-error">{errorMsg}</p>}

            <div className="login-forgot-row">
              <button
                type="button"
                className="login-forgot-link"
                onClick={handleForgotPassword}
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            <button
              type="submit"
              className="login-button"
              disabled={isLoading}
            >
              {isLoading ? "Ingresando..." : "Iniciar sesión"}
            </button>
          </form>

          <p className="login-register">
            ¿Tu institución todavía no tiene acceso?{" "}
            <button
              type="button"
              className="login-register-link"
              onClick={irARegistro}
            >
              Completá el registro
            </button>
          </p>
        </div>
      </main>
    </>
  );
}
