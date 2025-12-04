// ===========================================================
// CAMBIO OBLIGATORIO DE CONTRASEÑA (EMPLEADOS MEDISOFT)
// Se usa cuando el sistema exige renovar la contraseña
// (ej: primer login o contraseña vencida)
// ===========================================================

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import logoMedisoft from "../../assets/logo-medisoft.png";
import "../../styles/auth/login.css";

export default function AdminChangePassword() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ Misma regla fuerte que definimos para empleados:
  //  - 8 a 10 caracteres
  //  - al menos una mayúscula
  //  - al menos una minúscula
  //  - al menos un número
  //  - al menos un carácter especial
  const isStrongPassword = (value) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,10}$/;
    return regex.test(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!password || !passwordConfirmation) {
      setErrorMsg("Completá ambos campos de contraseña.");
      return;
    }

    if (password !== passwordConfirmation) {
      setErrorMsg("Las contraseñas no coinciden.");
      return;
    }

    if (!isStrongPassword(password)) {
      setErrorMsg(
        "La contraseña no cumple con los requisitos mínimos de seguridad."
      );
      return;
    }

    // 🔹 Por ahora simulamos el cambio (sin API real)
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessMsg(
        "Tu contraseña fue actualizada correctamente. Ahora podés ingresar al panel administrativo."
      );

      // Después de un rato mandamos al dashboard admin
      setTimeout(() => {
        navigate("/admin");
      }, 1800);
    }, 1200);

    // 🔹 Cuando conectes con API real, harías algo así:
    //
    // try {
    //   setIsSubmitting(true);
    //   const response = await fetch(
    //     "https://api.medisoft.com.ar/admin-change-password.php",
    //     {
    //       method: "POST",
    //       headers: {
    //         "Content-Type": "application/json",
    //         // acá podrías mandar token de sesión admin
    //       },
    //       body: JSON.stringify({
    //         new_password: password,
    //       }),
    //     }
    //   );
    //
    //   if (!response.ok) {
    //     throw new Error("No se pudo actualizar la contraseña.");
    //   }
    //
    //   setSuccessMsg("Tu contraseña fue actualizada correctamente.");
    //   setTimeout(() => navigate("/admin"), 1800);
    // } catch (error) {
    //   setErrorMsg(error.message || "Error al actualizar la contraseña.");
    // } finally {
    //   setIsSubmitting(false);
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
          {/* Logo corporativo */}
          <div className="login-logo-circle">
            <img src={logoMedisoft} alt="Medisoft" className="login-logo" />
          </div>

          <h1 className="login-title">Actualizá tu contraseña</h1>
          <p className="login-subtitle">
            Por seguridad, es obligatorio que renueves tu contraseña antes de
            continuar usando el panel administrativo.
          </p>

          <p className="login-warning">
            Esta pantalla sólo aparece cuando el sistema detecta que tu
            contraseña venció o es la primera vez que ingresás.
          </p>

          {/* Reglas claras de seguridad */}
          <ul className="password-rules">
            <li>Entre 8 y 10 caracteres.</li>
            <li>Al menos una letra mayúscula.</li>
            <li>Al menos una letra minúscula.</li>
            <li>Al menos un número.</li>
            <li>Al menos un carácter especial (ej: ! @ # $ % &amp;).</li>
          </ul>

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

            {errorMsg && <p className="login-error">{errorMsg}</p>}
            {successMsg && <p className="login-success">{successMsg}</p>}

            <button
              type="submit"
              className="login-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Guardando..." : "Actualizar contraseña"}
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
