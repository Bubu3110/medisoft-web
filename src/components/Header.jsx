// ===========================================================
// HEADER - Barra de navegación principal
// -----------------------------------------------------------
// Este componente es el header que aparece en todas las 
// páginas públicas de la web (landing, login, registro, etc.)
//
// Incluye:
//  - Logo de Medisoft con link al inicio
//  - Menú de navegación con scroll suave a las secciones
//  - Submenú desplegable para Modalidades (SaaS / Licencia)
//  - Botones de Ingresar y Registrarme
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logoMedisoft from "../assets/logo-medisoft.png";

export default function Header() {
  // Hook para navegar entre páginas
  const navigate = useNavigate();
  
  // Hook para saber en qué página estamos
  const location = useLocation();
  
  // Estado para mostrar/ocultar el submenú de Modalidades
  const [showModalidades, setShowModalidades] = useState(false);

  // -----------------------------------------------------------
  // Función para hacer scroll a una sección de la Landing
  // Si estoy en la landing, hace scroll directo.
  // Si estoy en otra página, primero navega a "/" y después
  // hace scroll a la sección.
  // -----------------------------------------------------------
  const irASeccion = (seccionId) => {
    // Cierro el submenú por las dudas
    setShowModalidades(false);
    
    if (location.pathname === "/") {
      // Ya estoy en la landing, hago scroll directo
      const el = document.getElementById(seccionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      // Estoy en otra página, primero voy a la landing
      navigate("/#" + seccionId);
      // Espero un poquito y después hago scroll
      setTimeout(() => {
        const el = document.getElementById(seccionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };

  // -----------------------------------------------------------
  // Función para ir al inicio de la página
  // -----------------------------------------------------------
  const irAInicio = () => {
    if (location.pathname === "/") {
      // Ya estoy en la landing, solo subo al principio
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // Estoy en otra página, navego a la landing
      navigate("/");
    }
  };

  // -----------------------------------------------------------
  // Render del Header
  // -----------------------------------------------------------
  return (
    <header className="ms-header">
      <div className="ms-header-inner">

        {/* =====================================================
            LOGO + TEXTO
            Al hacer clic va al inicio
            ===================================================== */}
        <div className="ms-logo-wrap" onClick={irAInicio} style={{ cursor: "pointer" }}>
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
              Software para prepagas y obras sociales
            </span>
          </div>
        </div>

        {/* =====================================================
            MENÚ DE NAVEGACIÓN
            ===================================================== */}
        <nav className="ms-nav">
          {/* Botón Inicio */}
          <button
            type="button"
            className="ms-nav-link"
            onClick={irAInicio}
          >
            Inicio
          </button>

          {/* Botón Quiénes somos - hace scroll a esa sección */}
          <button
            type="button"
            className="ms-nav-link"
            onClick={() => irASeccion("quienes-somos")}
          >
            Quiénes somos
          </button>

          {/* Botón Soluciones - hace scroll a esa sección */}
          <button
            type="button"
            className="ms-nav-link"
            onClick={() => irASeccion("soluciones")}
          >
            Soluciones
          </button>

          {/* =================================================
              MODALIDADES CON SUBMENÚ DESPLEGABLE
              Al pasar el mouse se abre, al salir se cierra
              ================================================= */}
          <div 
            className="ms-nav-dropdown"
            onMouseEnter={() => setShowModalidades(true)}
            onMouseLeave={() => setShowModalidades(false)}
          >
            <button
              type="button"
              className="ms-nav-link ms-nav-link-dropdown"
            >
              Modalidades ▾
            </button>
            
            {/* Submenú que aparece cuando showModalidades es true */}
            {showModalidades && (
              <div className="ms-dropdown-menu">
                <button
                  type="button"
                  className="ms-dropdown-item"
                  onClick={() => irASeccion("modalidad-saas")}
                >
                  ☁️ SaaS
                </button>
                <button
                  type="button"
                  className="ms-dropdown-item"
                  onClick={() => irASeccion("modalidad-licencia")}
                >
                  🔐 Licencias
                </button>
              </div>
            )}
          </div>

          {/* Botón Contacto - hace scroll a esa sección */}
          <button
            type="button"
            className="ms-nav-link"
            onClick={() => irASeccion("contacto")}
          >
            Contacto
          </button>

          {/* =================================================
              BOTONES DE ACCESO
              ================================================= */}
          
          {/* Botón para ir al login (clientes existentes) */}
          <button
            type="button"
            className="ms-btn-header"
            onClick={() => navigate("/ingreso")}
          >
            Ingresar
          </button>

          {/* Botón para registrar una nueva institución */}
          <button
            type="button"
            className="ms-btn-header-outline"
            onClick={() => navigate("/registro-cliente")}
          >
            Registrarme
          </button>
        </nav>

      </div>
    </header>
  );
}