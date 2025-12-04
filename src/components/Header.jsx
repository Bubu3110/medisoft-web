// src/components/Header.jsx
import React from "react";
import logoMedisoft from "../assets/logo-medisoft.png";

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function Header() {
  return (
    <header className="ms-header">
      <div className="ms-header-inner">

        {/* LOGO + TEXTO */}
        <div className="ms-logo-wrap">
          <div className="ms-logo-circle">
            <img
              src={logoMedisoft}
              alt="Medisoft"
              className="ms-logo-img"
            />
          </div>
          <div className="ms-logo-text">
            <span className="ms-brand-title">Medisoft</span>
            <span className="ms-brand-sub">
              Software para prepagas, obras sociales y clínicas
            </span>
          </div>
        </div>

        {/* MENÚ */}
        <nav className="ms-nav">
          <button
            type="button"
            className="ms-nav-link"
            onClick={() => scrollToSection("inicio")}
          >
            Inicio
          </button>

          <button
            type="button"
            className="ms-nav-link"
            onClick={() => scrollToSection("quienes-somos")}
          >
            Quiénes somos
          </button>

          <button
            type="button"
            className="ms-nav-link"
            onClick={() => scrollToSection("soluciones")}
          >
            Soluciones
          </button>

          <button
            type="button"
            className="ms-nav-link"
            onClick={() => scrollToSection("planes")}
          >
            Planes
          </button>

          <button
            type="button"
            className="ms-nav-link"
            onClick={() => scrollToSection("contacto")}
          >
            Contacto
          </button>

          {/* BOTONES DE ACCESO */}
          <button
            type="button"
            className="ms-btn-header"
            onClick={() => (window.location.href = "/ingreso")}
          >
            Ingresar
          </button>

          <button
            type="button"
            className="ms-btn-header-outline"
            onClick={() => (window.location.href = "/registro-cliente")}
          >
            Registrarme
          </button>
        </nav>

      </div>
    </header>
  );
}
