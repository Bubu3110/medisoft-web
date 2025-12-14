// ===========================================================
// CLIENTE DASHBOARD - Panel principal del cliente
// -----------------------------------------------------------
// Home / Dashboard del portal de clientes de Medisoft (vista web).
// Equivalente al HomeFragment de la app móvil:
//
//  - Perfil
//  - Facturas
//  - Pagos
//  - Incidentes
//  - Ayuda
//  - Cerrar sesión
//
// Autor: Micaela Bugueyro
// ===========================================================

import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import logoMedisoft from "../assets/logo-medisoft.png";
import "../styles/clienteDashboard.css";
import { useAuth } from "../context/AuthContext";

export default function ClienteDashboard() {
  const { user, cliente, logout } = useAuth();
  const navigate = useNavigate();

  // Nombre que muestro en el saludo
  const displayName =
    cliente?.razon_social || user?.nombre || "bienvenido a Medisoft";

  // -----------------------------------------------------------
  // Función para cerrar sesión
  // Primero limpio la sesión y después voy a la pantalla de
  // agradecimiento (/logout) igual que en la app Android
  // -----------------------------------------------------------
  const handleLogout = () => {
    logout();
    navigate("/logout");
  };

  return (
    <>
      <Header />

      <main className="cliente-dashboard-page">
        {/* =====================================================
            BLOQUE SUPERIOR: presentación + resumen
            ===================================================== */}
        <section className="cliente-dashboard-hero">
          {/* COLUMNA IZQUIERDA */}
          <div className="cliente-dashboard-left">
            {/* Logo redondo tipo app */}
            <div className="cliente-dashboard-logo-circle">
              <img
                src={logoMedisoft}
                alt="Medisoft"
                className="cliente-dashboard-logo"
              />
            </div>

            <h1 className="cliente-dashboard-title">
              Hola, {displayName}
            </h1>

            <p className="cliente-dashboard-subtitle">
              Este es tu panel principal de Medisoft. Desde acá podés acceder a
              tu perfil, ver tus facturas, revisar tus pagos y hacer
              seguimiento de tus incidentes, igual que en la app móvil.
            </p>

            <ul className="cliente-dashboard-highlights">
              <li>
                ✓ Facturas organizadas por estado: pagadas, pendientes y
                vencidas.
              </li>
              <li>
                ✓ Historial de pagos sincronizado con la aplicación móvil.
              </li>
              <li>
                ✓ Incidentes y soporte siempre disponibles.
              </li>
            </ul>
          </div>

          {/* COLUMNA DERECHA: tarjeta de resumen */}
          <div className="cliente-dashboard-right">
            <div className="cliente-dashboard-summary-card">
              <h2>Resumen rápido</h2>

              <div className="cliente-dashboard-kpis">
                <div className="cliente-dashboard-kpi">
                  <span className="kpi-label">Facturas pendientes</span>
                  <span className="kpi-value kpi-warning">3</span>
                </div>

                <div className="cliente-dashboard-kpi">
                  <span className="kpi-label">Facturas vencidas</span>
                  <span className="kpi-value kpi-danger">1</span>
                </div>

                <div className="cliente-dashboard-kpi">
                  <span className="kpi-label">Último pago</span>
                  <span className="kpi-value">15/11/2025</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            BLOQUE CENTRAL: accesos rápidos
            ===================================================== */}
        <section className="cliente-dashboard-actions">
          <h2 className="cliente-dashboard-actions-title">
            ¿Qué querés hacer hoy?
          </h2>

          <div className="cliente-dashboard-actions-grid">
            {/* PERFIL */}
            <button
              type="button"
              className="cliente-dashboard-action-card perfil"
              onClick={() => navigate("/cliente/perfil")}
            >
              <span className="action-icon">👤</span>
              <h3>Perfil</h3>
              <p>Consultá tus datos básicos y de contacto.</p>
            </button>

            {/* FACTURAS */}
            <button
              type="button"
              className="cliente-dashboard-action-card facturas"
              onClick={() => navigate("/cliente/facturas")}
            >
              <span className="action-icon">📄</span>
              <h3>Facturas</h3>
              <p>Ver facturas emitidas, pendientes y vencidas.</p>
            </button>

            {/* PAGOS */}
            <button
              type="button"
              className="cliente-dashboard-action-card pagos"
              onClick={() => navigate("/cliente/pagos")}
            >
              <span className="action-icon">💳</span>
              <h3>Pagos</h3>
              <p>Revisar el historial de pagos realizados.</p>
            </button>

            {/* INCIDENTES */}
            <button
              type="button"
              className="cliente-dashboard-action-card incidentes"
              onClick={() => navigate("/cliente/incidentes")}
            >
              <span className="action-icon">⚠️</span>
              <h3>Incidentes</h3>
              <p>Cargar un incidente nuevo o seguir los existentes.</p>
            </button>

            {/* AYUDA */}
            <button
              type="button"
              className="cliente-dashboard-action-card ayuda"
              onClick={() => navigate("/cliente/ayuda")}
            >
              <span className="action-icon">❓</span>
              <h3>Ayuda</h3>
              <p>Preguntas frecuentes y canales de soporte.</p>
            </button>
          </div>
        </section>

        {/* =====================================================
            BLOQUE INFERIOR: Cerrar sesión
            ===================================================== */}
        <section className="cliente-dashboard-logout">
          <div className="cliente-dashboard-logout-card">
            <p className="cliente-dashboard-logout-text">
              Por seguridad, te recomiendo cerrar sesión cuando termines de usar
              el portal, especialmente si estás en una computadora compartida.
            </p>

            <button
              type="button"
              className="cliente-dashboard-logout-btn"
              onClick={handleLogout}
            >
              Cerrar sesión
            </button>
          </div>
        </section>
      </main>
    </>
  );
}