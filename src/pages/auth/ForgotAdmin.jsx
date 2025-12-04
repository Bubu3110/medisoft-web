// ===========================================================
// OLVIDÉ MI CONTRASEÑA (EMPLEADOS MEDISOFT)
// Versión corporativa para acceso interno
// ===========================================================

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import logoMedisoft from "../../assets/logo-medisoft.png";
import "../../styles/auth/login.css";

export default function ForgotAdmin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isSending, setIsSending] = useState(false);

  // Más adelante podés cambiar esto por un fetch real:
  // const API_FORGOT_ADMIN_URL = "https://api.medisoft.com.ar/admin-forgot-password.php";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const trimmed = email.trim();

    if (!trimmed) {
      setErrorMsg("Ingresá tu correo corporativo");
      return;
    }

    // Validación básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) {
      setErrorMsg("Email inválido");
      return;
    }

    // 🔹 Por ahora simulamos el envío (como hiciste en la app)
    setIsSending(true);

    setTimeout(() => {
      setIsSending(false);
      setSuccessMsg(
        "Si el correo corresponde a un usuario interno, te voy a enviar un email con las instrucciones para restablecer tu contraseña."
      );

      // Después de un ratito, lo devuelvo al login admin
      setTimeout(() => {
        navigate("/login-admin");
      }, 1800);
    }, 1200);

    // 🔹 Cuando conectes con la API real, sería algo así:
    //
    // try {
    //   setIsSending(true);
    //   const response = await fetch(API_FORGOT_ADMIN_URL, {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({ email: trimmed }),
    //   });
    //
    //   if (!response.ok) {
    //     throw new Error("No se pudo procesar la solicitud");
    //   }
    //
    //   setSuccessMsg(
    //     "Si el correo corresponde a un usuario interno, te enviamos un email con las instrucciones."
    //   );
    //
    //   setTimeout(() => navigate("/login-admin"), 1800);
    // } catch (error) {
    //   setErrorMsg(error.message || "Error al procesar la solicitud");
    // } finally {
    //   setIsSending(false);
    // }
  };

  const volverAlLogin = () => {
    navigate("/login-admin");
  };

  return (
    <>
      <Header />

      <main className="login-page">
        <div className="login-card">
          {/* Logo corporativo con halo */}
          <div className="login-logo-circle">
            <img src={logoMedisoft} alt="Medisoft" className="login-logo" />
          </div>

          <h1 className="login-title">Recuperar acceso interno</h1>
          <p className="login-subtitle">
            Ingresá tu correo corporativo de Medisoft para iniciar el proceso de
            restablecimiento de contraseña.
          </p>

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

            {errorMsg && <p className="login-error">{errorMsg}</p>}
            {successMsg && <p className="login-success">{successMsg}</p>}

            <button
              type="submit"
              className="login-button"
              disabled={isSending}
            >
              {isSending ? "Enviando..." : "Enviar instrucciones"}
            </button>
          </form>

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
