// ===========================================================
// ADMIN 2FA - Verificación en dos pasos para empleados
// -----------------------------------------------------------
// Esta pantalla es la verificación en dos pasos (2FA) para los
// empleados internos de Medisoft.
// 
// IMPORTANTE: Acá NO intervienen obras sociales ni prepagas.
// Esto es SOLO para el personal interno de la empresa Medisoft.
// 
// Flujo:
//  1. El empleado ya pasó el login con usuario/contraseña
//  2. Ahora tiene que ingresar un código de 6 dígitos
//  3. El código se envía por email corporativo o app de auth
//  4. Si es correcto → accede al panel administrativo
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState } from "react";
import Header from "../../components/Header";
import logoMedisoft from "../../assets/logo-medisoft.png";
import "../../styles/auth/login.css";

export default function Admin2FA() {
  // -----------------------------------------------------------
  // Estado para guardar el código de 6 dígitos que ingresa
  // el empleado
  // -----------------------------------------------------------
  const [code, setCode] = useState("");

  // -----------------------------------------------------------
  // Manejo del envío del formulario
  // -----------------------------------------------------------
  const handleSubmit = (e) => {
    e.preventDefault();

    // Valido que haya exactamente 6 dígitos
    if (!code.trim() || code.trim().length !== 6) {
      alert("Ingresá el código de 6 dígitos");
      return;
    }

    // TODO: En el futuro, acá llamo al backend para validar:
    // POST /admin/2fa/verify.php  { code }
    console.log("Código 2FA admin:", code);

    // Si el código es correcto → ingreso al panel administrativo
    window.location.href = "/admin";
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
              Mismo estilo circular que en el login
              ===================================================== */}
          <div className="login-logo-circle">
            <img src={logoMedisoft} alt="Medisoft" className="login-logo" />
          </div>

          {/* =====================================================
              TÍTULO Y SUBTÍTULO
              Mensaje pensado para empleados internos, no menciono
              afiliados ni obras sociales.
              ===================================================== */}
          <h1 className="login-title">Verificación en dos pasos</h1>
          <p className="login-subtitle">
            Ingresá el código de 6 dígitos que enviamos a tu correo corporativo
            o a tu app de autenticación.
          </p>

          {/* =====================================================
              FORMULARIO DEL CÓDIGO 2FA
              ===================================================== */}
          <form className="login-form" onSubmit={handleSubmit}>
            <label className="login-label">
              Código de verificación

              {/* Input numérico de 6 dígitos */}
              <input
                type="text"
                className="login-input"
                inputMode="numeric"
                maxLength={6}
                placeholder="••••••"
                value={code}
                onChange={(e) => 
                  // Solo permito números, reemplazo cualquier otra cosa
                  setCode(e.target.value.replace(/\D/g, ""))
                }
              />
            </label>

            {/* Botón para confirmar el código */}
            <button type="submit" className="login-button">
              Confirmar código
            </button>
          </form>

          {/* =====================================================
              TEXTO DE AYUDA
              Por si no recibe el código
              ===================================================== */}
          <p className="login-hint">
            Si no recibiste el código, esperá unos segundos y revisá tu carpeta
            de spam. Si el problema persiste, escribinos a{" "}
            <strong>soporte@medisoft.com.ar</strong>.
          </p>

        </div>
      </main>
    </>
  );
}