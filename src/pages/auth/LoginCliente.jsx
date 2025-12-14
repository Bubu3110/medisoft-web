// ===========================================================
// LOGIN CLIENTE (PORTAL WEB)
// -----------------------------------------------------------
// Esta pantalla permite que el CLIENTE (obra social o prepaga,
// NO un afiliado) acceda al portal web.
//
// Desde acá:
//
//  - El cliente ingresa con su CUIT o email + contraseña.
//  - Uso el contexto de autenticación (AuthContext) para llamar
//    al login real contra la API PHP (login.php).
//  - Si el login es exitoso, lo derivo a "/cliente".
//  - Si falla, muestro mensaje de error.
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import logoMedisoft from "../../assets/logo-medisoft.png";
import "../../styles/auth/login.css";
import { useAuth } from "../../context/AuthContext";

export default function LoginCliente() {
  // Extraigo del contexto la función de login y el flag loading
  const { loginCliente, isLoading } = useAuth();

  // Navegación entre pantallas
  const navigate = useNavigate();

  // Estado de los campos del formulario
  const [cuitOrEmail, setCuitOrEmail] = useState("");
  const [password, setPassword] = useState("");

  // Estado para mostrar/ocultar la contraseña
  const [showPassword, setShowPassword] = useState(false);

  // Mensaje de error que aparece debajo del formulario
  const [errorMsg, setErrorMsg] = useState("");

  // -----------------------------------------------------------
  // Función para limpiar el CUIT (quitar guiones y espacios)
  // El usuario puede escribir 20-12345678-9 o 20123456789
  // y lo mandamos siempre sin guiones al backend
  // -----------------------------------------------------------
  const limpiarCuit = (valor) => {
    return valor.replace(/[-\s]/g, "");
  };

  // -----------------------------------------------------------
  // Manejo del envío del formulario
  // -----------------------------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    // Limpio el CUIT/email de guiones y espacios
    const usuarioLimpio = limpiarCuit(cuitOrEmail.trim());

    console.log("=== INICIANDO LOGIN ===");
    console.log("Usuario (CUIT/Email):", usuarioLimpio);
    console.log("Password:", password ? "****" : "VACÍO");

    // Validación: CUIT/email no puede estar vacío
    if (!usuarioLimpio) {
      setErrorMsg("Ingresá tu CUIT o correo electrónico");
      return;
    }

    // Validación: contraseña no puede estar vacía
    if (!password.trim()) {
      setErrorMsg("Ingresá tu contraseña");
      return;
    }

    try {
      console.log("Llamando a loginCliente...");
      // Llamo al método real del contexto que hace POST a login.php
      // AuthContext recibe dniOrEmail y lo convierte a 'usuario' para el backend
      await loginCliente({ dniOrEmail: usuarioLimpio, password });

      console.log("Login exitoso, redirigiendo...");
      // Si fue exitoso → voy al panel del cliente
      navigate("/cliente");
    } catch (error) {
      console.error("Error en login:", error);
      // Cualquier error del backend lo muestro acá
      setErrorMsg(error.message || "Error al iniciar sesión");
    }
  };

  // -----------------------------------------------------------
  // Toggle para mostrar/ocultar contraseña
  // -----------------------------------------------------------
  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  // -----------------------------------------------------------
  // Link: ¿Olvidaste tu contraseña?
  // -----------------------------------------------------------
  const handleForgotPassword = () => {
    navigate("/cliente/olvide-password");
  };

  // -----------------------------------------------------------
  // Link: registro de nueva institución cliente
  // -----------------------------------------------------------
  const irARegistro = () => {
    navigate("/registro-cliente");
  };

  // -----------------------------------------------------------
  // Render principal
  // -----------------------------------------------------------
  return (
    <>
      {/* Header general de la web */}
      <Header />

      <main className="login-page">
        <div className="login-card">
          {/* Logo redondo animado, siguiendo el estilo de la app */}
          <div className="login-logo-circle">
            <img src={logoMedisoft} alt="Medisoft" className="login-logo" />
          </div>

          <h1 className="login-title">Iniciar sesión</h1>
          <p className="login-subtitle">
            Accedé al portal web de Medisoft para ver tus facturas, pagos e
            incidentes.
          </p>

          {/* Formulario de autenticación */}
          <form className="login-form" onSubmit={handleSubmit}>
            {/* Campo CUIT o Email */}
            <label className="login-label">
              CUIT o correo electrónico
              <input
                id="cuitOrEmail"
                name="cuitOrEmail"
                type="text"
                className="login-input"
                placeholder="Ej: 20123456789 o usuario@empresa.com"
                value={cuitOrEmail}
                onChange={(e) => setCuitOrEmail(e.target.value)}
                autoComplete="username"
              />
            </label>

            {/* Campo contraseña con botón ver/ocultar */}
            <label className="login-label">
              Contraseña
              <div className="login-password-wrapper">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className="login-input login-input-password"
                  placeholder="Ingresá tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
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

            {/* Mensaje de error general */}
            {errorMsg && <p className="login-error">{errorMsg}</p>}

            {/* Link a recuperar contraseña */}
            <div className="login-forgot-row">
              <button
                type="button"
                className="login-forgot-link"
                onClick={handleForgotPassword}
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            {/* Botón principal */}
            <button
              type="submit"
              className="login-button"
              disabled={isLoading}
            >
              {isLoading ? "Ingresando..." : "Iniciar sesión"}
            </button>
          </form>

          {/* Link a registro de institución cliente */}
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