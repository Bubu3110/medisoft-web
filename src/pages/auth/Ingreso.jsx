// src/pages/auth/Ingreso.jsx
import React from "react";
import logoMedisoft from "../../assets/logo-medisoft.png";
import "../../styles/auth/ingreso.css";

const Ingreso = () => {
  return (
    <div className="ingreso-wrapper">
      {/* Columna izquierda: logo redondo con zoom */}
      <div className="ingreso-logo-container">
        <img
          src={logoMedisoft}
          alt="Medisoft"
          className="ingreso-logo"
        />
      </div>

      {/* Columna derecha: textos + botones */}
      <div className="ingreso-content">
        <h1 className="ingreso-title">Elegí tu tipo de acceso</h1>
        <p className="ingreso-sub">Seleccione una opción para continuar.</p>

        <div className="ingreso-buttons-row">
          <button
            className="btn-ingreso-empresa"
            onClick={() => (window.location.href = "/login-admin")}
          >
            Empresa
          </button>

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
