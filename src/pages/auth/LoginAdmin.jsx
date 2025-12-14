// ===========================================================
// LOGIN ADMINISTRATIVO (EMPLEADOS MEDISOFT)
// -----------------------------------------------------------
// Esta pantalla es el punto de acceso para el equipo interno
// de Medisoft (empleados y administradores).
//
// Funcionalidades:
//   - Validación de dominio corporativo (@medisoft.com.ar)
//   - Login real contra la API Laravel
//   - Ojito para ver/ocultar contraseña
//   - Manejo de errores
//   - Redirección al dashboard admin
//
// Credenciales de prueba:
//   - Email: soporte@medisoft.com.ar
//   - Password: password
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import logoMedisoft from "../../assets/logo-medisoft.png";
import "../../styles/auth/login.css";

// URL de la API Laravel que configuramos en Hostinger
const API_BASE_URL = "https://medisoft.com.ar/medisoft_api_web/medisoft_api_web/public/api";

export default function LoginAdmin() {
  // =========================================================
  // ESTADOS DEL COMPONENTE
  // =========================================================

  // Hook de navegación para moverse entre pantallas
  const navigate = useNavigate();

  // Campos del formulario
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Estado para mostrar/ocultar la contraseña
  const [showPassword, setShowPassword] = useState(false);

  // Mensaje de error que muestro debajo de los inputs
  const [errorMsg, setErrorMsg] = useState("");

  // Flag para deshabilitar el botón mientras valido
  const [isLoading, setIsLoading] = useState(false);

  // =========================================================
  // VALIDACIONES
  // =========================================================

  // Valido formato básico de email
  const isValidEmailFormat = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };

  // Verifico que sea email corporativo de Medisoft
  // Solo acepto @medisoft.com.ar
  const isCorporateEmail = (value) => {
    const lower = value.toLowerCase();
    return lower.endsWith("@medisoft.com.ar");
  };

  // =========================================================
  // TOGGLE PARA VER/OCULTAR CONTRASEÑA
  // =========================================================
  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  // =========================================================
  // ENVÍO DEL FORMULARIO - LOGIN REAL CONTRA LA API
  // =========================================================

  const handleSubmit = async (e) => {
    // Evito que el formulario recargue la página
    e.preventDefault();
    
    // Limpio errores anteriores
    setErrorMsg("");

    // Obtengo los valores sin espacios
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    // ---------------------------------------------------------
    // VALIDACIÓN: Email requerido
    // ---------------------------------------------------------
    if (!trimmedEmail) {
      setErrorMsg("Ingresá tu correo corporativo");
      return;
    }

    // ---------------------------------------------------------
    // VALIDACIÓN: Formato de email válido
    // ---------------------------------------------------------
    if (!isValidEmailFormat(trimmedEmail)) {
      setErrorMsg("Email inválido");
      return;
    }

    // ---------------------------------------------------------
    // VALIDACIÓN: Solo emails de Medisoft
    // ---------------------------------------------------------
    if (!isCorporateEmail(trimmedEmail)) {
      setErrorMsg(
        "Sólo se permite el acceso con correos corporativos de Medisoft (@medisoft.com.ar)."
      );
      return;
    }

    // ---------------------------------------------------------
    // VALIDACIÓN: Password requerido
    // ---------------------------------------------------------
    if (!trimmedPassword) {
      setErrorMsg("Ingresá tu contraseña");
      return;
    }

    // =========================================================
    // LLAMADA A LA API REAL DE LOGIN
    // =========================================================

    try {
      // Activo el loading
      setIsLoading(true);

      // Hago POST a la API de login en Laravel
      const response = await fetch(`${API_BASE_URL}/login-usuario`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: trimmedEmail,
          password: trimmedPassword,
        }),
      });

      // Parseo la respuesta JSON
      const data = await response.json();

      // ---------------------------------------------------------
      // Si el login falló, muestro el error
      // ---------------------------------------------------------
      if (!data.ok) {
        throw new Error(data.message || "Credenciales incorrectas");
      }

      // =========================================================
      // LOGIN EXITOSO
      // =========================================================

      // Guardo el token en localStorage para futuras peticiones
      localStorage.setItem("ms_admin_token", data.data.token);
      
      // Guardo los datos del usuario logueado
      localStorage.setItem("ms_admin_user", JSON.stringify(data.data.usuario));

      // Redirijo al dashboard administrativo
      navigate("/admin");

    } catch (error) {
      // ---------------------------------------------------------
      // Si hay error, muestro el mensaje
      // ---------------------------------------------------------
      setErrorMsg(error.message || "Error al iniciar sesión");
    } finally {
      // Siempre desactivo el loading al terminar
      setIsLoading(false);
    }
  };

  // =========================================================
  // OLVIDÉ MI CONTRASEÑA
  // =========================================================

  const handleForgotPassword = () => {
    navigate("/admin/olvide-password");
  };

  // =========================================================
  // RENDER DEL COMPONENTE
  // =========================================================

  return (
    <>
      {/* Header principal de Medisoft */}
      <Header />

      <main className="login-page">
        <div className="login-card">
          
          {/* Logo corporativo dentro de un círculo */}
          <div className="login-logo-circle">
            <img src={logoMedisoft} alt="Medisoft" className="login-logo" />
          </div>

          {/* Título */}
          <h1 className="login-title">Acceso administrativo</h1>
          <p className="login-subtitle">
            Área exclusiva para empleados autorizados de Medisoft.
          </p>

          {/* Formulario de login */}
          <form className="login-form" onSubmit={handleSubmit}>
            
            {/* Campo: correo corporativo */}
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

            {/* Campo: contraseña con ojito */}
            <label className="login-label">
              Contraseña
              <div className="login-password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  className="login-input login-input-password"
                  placeholder="Ingresá tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={toggleShowPassword}
                  title={showPassword ? "Ocultar contraseña" : "Ver contraseña"}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </label>

            {/* Mensaje de error */}
            {errorMsg && <p className="login-error">{errorMsg}</p>}

            {/* Link olvidé contraseña */}
            <div className="login-forgot-row">
              <button
                type="button"
                className="login-forgot-link"
                onClick={handleForgotPassword}
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            {/* Botón de login */}
            <button type="submit" className="login-button" disabled={isLoading}>
              {isLoading ? "Validando..." : "Ingresar"}
            </button>
          </form>
        </div>
      </main>
    </>
  );
}