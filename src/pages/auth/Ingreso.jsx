// ===========================================================
// PANTALLA DE INGRESO (WEB MEDISOFT)
// -----------------------------------------------------------
// Esta pantalla es la primera que ve cualquier usuario cuando
// quiere entrar a la plataforma web.
//
// Desde acá definimos un punto de bifurcación claro:
//
//   🔹 Acceso EMPRESA  → login administrativo interno (empleados)
//   🔹 Acceso CLIENTE  → login del cliente (obra social / prepaga)
//
// Esta estructura imita lo que ya hago en la app móvil:
// separar completamente los roles para evitar confusiones
// y mantener distinto el flujo administrativo del flujo del cliente.
//
// -----------------------------------------------------------
// TODO - MEJORAS FUTURAS:
// -----------------------------------------------------------
// Más adelante quiero separar esto en dos pantallas distintas:
//   - Una pantalla exclusiva para EMPLEADOS de Medisoft
//   - Una pantalla exclusiva para CLIENTES (obras sociales/prepagas)
//
// Así cada tipo de usuario tiene su propia URL de acceso y no
// comparten esta pantalla de selección. Por ahora lo dejo así
// porque es funcional, pero la idea es mejorar la experiencia
// de cada rol por separado.
// -----------------------------------------------------------
//
// Autor: Micaela Bugueyro
// ===========================================================

import React from "react";
import logoMedisoft from "../../assets/logo-medisoft.png";
import "../../styles/auth/ingreso.css";

const Ingreso = () => {
  return (
    <div className="ingreso-wrapper">
      {/* =====================================================
          COLUMNA IZQUIERDA
          Logo redondo con efecto de zoom (manejado por CSS)
          ===================================================== */}
      <div className="ingreso-logo-container">
        <img
          src={logoMedisoft}
          alt="Medisoft"
          className="ingreso-logo"
        />
      </div>

      {/* =====================================================
          COLUMNA DERECHA
          Título + subtítulo + botones para elegir el acceso
          ===================================================== */}
      <div className="ingreso-content">
        <h1 className="ingreso-title">Elegí tu tipo de acceso</h1>
        <p className="ingreso-sub">Seleccioná una opción para continuar.</p>

        {/* =================================================
            BOTONES DE ACCESO
            - Empresa  → login-admin (empleados de Medisoft)
            - Cliente  → login-cliente (obras sociales/prepagas)
            
            Uso window.location.href porque quiero una 
            redirección inmediata sin depender del router.
            
            TODO: En el futuro, estos van a ser dos URLs
            completamente separadas.
            ================================================= */}
        <div className="ingreso-buttons-row">
          {/* Botón para empleados internos de Medisoft */}
          <button
            className="btn-ingreso-empresa"
            onClick={() => (window.location.href = "/login-admin")}
          >
            Empresa
          </button>

          {/* Botón para clientes (obras sociales y prepagas) */}
          <button
            className="btn-ingreso-cliente"
            onClick={() => (window.location.href = "/login-cliente")}
          >
            Cliente
          </button>
        </div>
      </div>
    </div>
  );
};

export default Ingreso;