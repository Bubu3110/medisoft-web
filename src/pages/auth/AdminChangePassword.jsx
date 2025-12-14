// ===========================================================
// CAMBIO OBLIGATORIO DE CONTRASEÑA (EMPLEADOS MEDISOFT)
// -----------------------------------------------------------
// Esta pantalla la uso EXCLUSIVAMENTE para el personal interno
// de Medisoft (empleados).
//
// Escenarios típicos:
//  - Primer inicio de sesión obligatorio → el sistema me obliga
//    a definir una contraseña nueva.
//  - La contraseña venció por política interna de seguridad.
//  - Desde el backend marco que un usuario debe renovarla.
//
// IMPORTANTE: acá no intervienen obras sociales ni prepagas.
// Es solo parte del flujo de acceso al panel administrativo.
// ===========================================================

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import logoMedisoft from "../../assets/logo-medisoft.png";
import "../../styles/auth/login.css";

export default function AdminChangePassword() {
  const navigate = useNavigate();

  // Guardo en estado la contraseña nueva y su confirmación
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");

  // Mensajes de error / éxito para mostrar arriba del botón
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Flag para deshabilitar el botón mientras “guardo”
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ Regla fuerte que definí para empleados internos:
  //  - 8 a 10 caracteres
  //  - al menos una mayúscula
  //  - al menos una minúscula
  //  - al menos un número
  //  - al menos un carácter especial
  //
  // Esta política la uso para el panel administrativo,
  // distinta de la que uso para los clientes si más adelante
  // quiero diferenciar niveles de seguridad.
  const isStrongPassword = (value) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,10}$/;
    return regex.test(value);
  };

  // Cuando el empleado envía el formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    // Valido que los dos campos estén completos
    if (!password || !passwordConfirmation) {
      setErrorMsg("Completá ambos campos de contraseña.");
      return;
    }

    // Valido que las dos contraseñas coincidan
    if (password !== passwordConfirmation) {
      setErrorMsg("Las contraseñas no coinciden.");
      return;
    }

    // Valido que cumpla la regla de seguridad definida arriba
    if (!isStrongPassword(password)) {
      setErrorMsg(
        "La contraseña no cumple con los requisitos mínimos de seguridad."
      );
      return;
    }

    // 🔹 Por ahora simulo el cambio de contraseña (sin API real).
    //    Esto lo dejo así mientras termino la tesis y la parte
    //    administrativa. Después lo conecto al backend de verdad.
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessMsg(
        "Tu contraseña fue actualizada correctamente. Ahora podés ingresar al panel administrativo."
      );

      // Después de un pequeño delay redirijo al dashboard admin
      setTimeout(() => {
        navigate("/admin");
      }, 1800);
    }, 1200);

    // 🔹 Cuando conecte con la API real, el flujo va a ser algo así:
    //
    // try {
    //   setIsSubmitting(true);
    //
    //   const response = await fetch(
    //     "https://medisoft.com.ar/medisoft_api/api/medisoft_api/admin-change-password.php",
    //     {
    //       method: "POST",
    //       headers: {
    //         "Content-Type": "application/json",
    //         // acá más adelante puedo mandar el token de sesión admin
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

  // Si el empleado quiere volver al login administrativo
  const volverAlLogin = () => {
    navigate("/login-admin");
  };

  return (
    <>
      {/* Uso el mismo header general del sitio web de Medisoft */}
      <Header />

      <main className="login-page">
        <div className="login-card">
          {/* Logo corporativo en el círculo, igual que en el resto de auth */}
          <div className="login-logo-circle">
            <img src={logoMedisoft} alt="Medisoft" className="login-logo" />
          </div>

          {/* Título principal de la pantalla */}
          <h1 className="login-title">Actualizá tu contraseña</h1>

          {/* Explicación corta de por qué estoy acá */}
          <p className="login-subtitle">
            Por seguridad, es obligatorio que renueves tu contraseña antes de
            continuar usando el panel administrativo.
          </p>

          {/* Aclaro el contexto para el empleado de Medisoft */}
          <p className="login-warning">
            Esta pantalla sólo aparece cuando el sistema detecta que tu
            contraseña venció o es la primera vez que ingresás.
          </p>

          {/* Lista de reglas de seguridad (mismas que valida isStrongPassword) */}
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

            {/* Muestro error o éxito si corresponde */}
            {errorMsg && <p className="login-error">{errorMsg}</p>}
            {successMsg && <p className="login-success">{successMsg}</p>}

            {/* Botón principal para confirmar el cambio */}
            <button
              type="submit"
              className="login-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Guardando..." : "Actualizar contraseña"}
            </button>
          </form>

          {/* Link secundario para volver al login admin */}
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
