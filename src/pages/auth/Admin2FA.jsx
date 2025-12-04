// src/pages/auth/Admin2FA.jsx
import React, { useState } from "react";
import Header from "../../components/Header";
import logoMedisoft from "../../assets/logo-medisoft.png";
import "../../styles/auth/login.css";

export default function Admin2FA() {
  const [code, setCode] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!code.trim() || code.trim().length !== 6) {
      alert("Ingresá el código de 6 dígitos");
      return;
    }

    // 🔐 Después: POST /api/admin/2fa/verify con { code }
    console.log("Código 2FA admin:", code);

    // Si el código es correcto => panel admin
    window.location.href = "/admin";
  };

  return (
    <>
      <Header />

      <main className="login-page">
        <div className="login-card">
          <div className="login-logo-circle">
            <img src={logoMedisoft} alt="Medisoft" className="login-logo" />
          </div>

          <h1 className="login-title">Verificación en dos pasos</h1>
          <p className="login-subtitle">
            Ingresá el código de 6 dígitos que enviamos a tu correo corporativo
            o a tu app de autenticación.
          </p>

          <form className="login-form" onSubmit={handleSubmit}>
            <label className="login-label">
              Código de verificación
              <input
                type="text"
                className="login-input"
                inputMode="numeric"
                maxLength={6}
                placeholder="••••••"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              />
            </label>

            <button type="submit" className="login-button">
              Confirmar código
            </button>
          </form>

          <p className="login-hint">
            Si no recibiste el código, esperá unos segundos y verificá tu carpeta
            de spam. Si el problema persiste, contactá a{" "}
            <strong>soporte@medisoft.com.ar</strong>.
          </p>
        </div>
      </main>
    </>
  );
}
