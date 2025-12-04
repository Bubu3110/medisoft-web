// ===========================================================
// LOGIN ADMINISTRATIVO (EMPLEADOS MEDISOFT)
// Diseño profesional + preparado para 2FA + validaciones
// ===========================================================

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import logoMedisoft from "../../assets/logo-medisoft.png";
import "../../styles/auth/login.css";

export default function LoginAdmin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // 🔐 Valido formato básico de email
  const isValidEmailFormat = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };

  // 🔐 Restringo a correos corporativos de Medisoft
  // (ajustás dominios si después tenés otro, tipo @medisoft.com)
  const isCorporateEmail = (value) => {
    const lower = value.toLowerCase();
    return lower.endsWith("@medisoft.com.ar");
  };

  // 🔹 Más adelante vas a conectar esto con admin-login.php
  // Por ahora simulo una respuesta del backend.
  const fakeAdminLogin = async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          ok: true,

          // Simulamos datos que vendrían desde PHP:
          // - force_password_change: obligo a actualizar contraseña
          // - require_2fa: pido código extra
          force_password_change: false,
          require_2fa: true,
        });
      }, 900);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail) {
      setErrorMsg("Ingresá tu correo corporativo");
      return;
    }

    if (!isValidEmailFormat(trimmedEmail)) {
      setErrorMsg("Email inválido");
      return;
    }

    if (!isCorporateEmail(trimmedEmail)) {
      setErrorMsg(
        "Sólo se permite el acceso con correos corporativos de Medisoft (@medisoft.com.ar)."
      );
      return;
    }

    if (!trimmedPassword) {
      setErrorMsg("Ingresá tu contraseña");
      return;
    }

    try {
      setIsLoading(true);

      // 🔹 Acá luego reemplazás fakeAdminLogin() por fetch a admin-login.php
      const r = await fakeAdminLogin();

      if (!r.ok) {
        throw new Error("Credenciales incorrectas");
      }

      // 1) Si debe cambiar contraseña obligatoriamente
      if (r.force_password_change) {
        navigate("/admin/cambiar-password");
        return;
      }

      // 2) Si requiere 2FA
      if (r.require_2fa) {
        navigate("/admin-2fa", {
          state: {
            email: trimmedEmail,
          },
        });
        return;
      }

      // 3) Caso normal: entra al dashboard
      navigate("/admin");
    } catch (error) {
      setErrorMsg(error.message || "Error al iniciar sesión");
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    navigate("/admin/olvide-password");
  };

  return (
    <>
      <Header />

      <main className="login-page">
        <div className="login-card">
          {/* Logo corporativo */}
          <div className="login-logo-circle">
            <img src={logoMedisoft} alt="Medisoft" className="login-logo" />
          </div>

          <h1 className="login-title">Acceso administrativo</h1>
          <p className="login-subtitle">
            Área exclusiva para empleados autorizados de Medisoft.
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

            <button type="submit" className="login-button" disabled={isLoading}>
              {isLoading ? "Validando..." : "Ingresar"}
            </button>
          </form>
        </div>
      </main>
    </>
  );
}
