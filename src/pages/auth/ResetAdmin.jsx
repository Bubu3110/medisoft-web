// ===========================================================
// RESET DE CONTRASEÑA (EMPLEADOS MEDISOFT)
// Esta pantalla se abre cuando un usuario interno de Medisoft
// hace clic en el link enviado al mail para restablecer su password.
// Acá valido el token, valido la nueva contraseña y simulo el cambio.
// ===========================================================

import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import logoMedisoft from "../../assets/logo-medisoft.png";
import "../../styles/auth/login.css";

export default function ResetAdmin() {
  const navigate = useNavigate();
  const location = useLocation();

  // Leo el token que viene en la URL (?token=XXXX)
  // Si falta o es inválido, no dejo continuar.
  const searchParams = new URLSearchParams(location.search);
  const resetToken = searchParams.get("token") || "";

  // Estado interno para manejar las contraseñas,
  // mensajes de error/éxito y el estado del envío.
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Regla de contraseña fuerte para usuarios internos de Medisoft:
  // La aplico para seguridad adicional en el área administrativa.
  const isStrongPassword = (value) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,10}$/;
    return regex.test(value);
  };

  // Manejo del envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    // Si el token falta, aviso al usuario interno.
    if (!resetToken) {
      setErrorMsg(
        "El enlace de recuperación no es válido o ya fue utilizado. Pedí uno nuevo a Soporte."
      );
      return;
    }

    // Validación de campos vacíos
    if (!password || !passwordConfirmation) {
      setErrorMsg("Completá ambos campos de contraseña.");
      return;
    }

    // Las contraseñas deben coincidir
    if (password !== passwordConfirmation) {
      setErrorMsg("Las contraseñas no coinciden.");
      return;
    }

    // Fuerza mínima de seguridad
    if (!isStrongPassword(password)) {
      setErrorMsg(
        "La contraseña no cumple con los requisitos mínimos de seguridad."
      );
      return;
    }

    // Simulación del proceso real (hasta integrar backend definitivo)
    setIsSubmitting(true);

    // Simulo una demora como si estuviera llamando a la API real
    setTimeout(() => {
      setIsSubmitting(false);

      // Aviso de éxito
      setSuccessMsg(
        "Tu contraseña fue actualizada correctamente. Ahora podés ingresar al panel administrativo."
      );

      // Redirijo automáticamente al login admin luego de un segundo y medio
      setTimeout(() => {
        navigate("/login-admin");
      }, 1800);
    }, 1200);

    // ============================================
    // Cuando se conecte al backend real, voy a usar:
    // fetch("https://api.medisoft.com.ar/admin-reset-password.php", {...})
    // y mandar token + nueva contraseña.
    // ============================================

    // Ejemplo guardado por si lo necesito:
    //
    // try {
    //   setIsSubmitting(true);
    //
    //   const response = await fetch(
    //     "https://api.medisoft.com.ar/admin-reset-password.php",
    //     {
    //       method: "POST",
    //       headers: {
    //         "Content-Type": "application/json",
    //       },
    //       body: JSON.stringify({
    //         token: resetToken,
    //         password: password,
    //       }),
    //     }
    //   );
    //
    //   if (!response.ok) {
    //     throw new Error("No se pudo actualizar la contraseña.");
    //   }
    //
    //   setSuccessMsg("Tu contraseña fue actualizada correctamente.");
    //   setTimeout(() => navigate("/login-admin"), 1800);
    // } catch (error) {
    //   setErrorMsg(error.message || "Error al actualizar la contraseña.");
    // } finally {
    //   setIsSubmitting(false);
    // }
  };

  // Si el usuario quiere volver al login sin cambiar la contraseña
  const volverAlLogin = () => {
    navigate("/login-admin");
  };

  return (
    <>
      {/* Header general del portal */}
      <Header />

      <main className="login-page">
        <div className="login-card">
          {/* Logo corporativo */}
          <div className="login-logo-circle">
            <img src={logoMedisoft} alt="Medisoft" className="login-logo" />
          </div>

          {/* Títulos descriptivos */}
          <h1 className="login-title">Definir nueva contraseña</h1>
          <p className="login-subtitle">
            Ingresá una nueva contraseña para tu usuario interno de Medisoft.
          </p>

          {/* Reglas de contraseña para que el usuario sepa qué debe cumplir */}
          <ul className="password-rules">
            <li>Entre 8 y 10 caracteres.</li>
            <li>Al menos una letra mayúscula.</li>
            <li>Al menos una letra minúscula.</li>
            <li>Al menos un número.</li>
            <li>Al menos un carácter especial (ej: ! @ # $ % &amp;).</li>
          </ul>

          {/* Formulario principal */}
          <form className="login-form" onSubmit={handleSubmit}>
            <label className="login-label">
              Nueva contraseña
              <input
                type="password"
                className="login-input"
                placeholder="Ingresá tu nueva contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>

            <label className="login-label">
              Confirmar contraseña
              <input
                type="password"
                className="login-input"
                placeholder="Repetí la nueva contraseña"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
              />
            </label>

            {/* Mensajes dinámicos de error o éxito */}
            {errorMsg && <p className="login-error">{errorMsg}</p>}
            {successMsg && <p className="login-success">{successMsg}</p>}

            {/* Botón principal */}
            <button
              type="submit"
              className="login-button"
              disabled={isSubmitting || !resetToken}
            >
              {isSubmitting ? "Guardando..." : "Actualizar contraseña"}
            </button>
          </form>

          {/* Botón secundario para volver al login admin */}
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
