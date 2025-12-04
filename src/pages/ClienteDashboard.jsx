// src/pages/ClienteDashboard.jsx
// ---------------------------------------------------------------------
// Dashboard del portal de clientes de Medisoft (vista web).
// Después del login del cliente, lo vamos a redirigir a /cliente
// para que vea este resumen general.
// ---------------------------------------------------------------------

import React from "react";
import Header from "../components/Header";
import logoMedisoft from "../assets/logo-medisoft.png";
import "../styles/clienteDashboard.css";

export default function ClienteDashboard() {
  // Más adelante vamos a reemplazar los datos “hardcodeados” por
  // datos reales de tu API (las mismas facturas/pagos que ve en la app).

  return (
    <>
      <Header />

      <main className="cliente-dashboard-page">
        {/* BLOQUE SUPERIOR: presentación + resumen rápido */}
        <section className="cliente-dashboard-hero">
          {/* COLUMNA IZQUIERDA */}
          <div className="cliente-dashboard-left">
            {/* Logo redondo tipo app con efecto de profundidad */}
            <div className="cliente-dashboard-logo-circle">
              <img
                src={logoMedisoft}
                alt="Medisoft"
                className="cliente-dashboard-logo"
              />
            </div>

            <h1 className="cliente-dashboard-title">
              Hola, bienvenido a tu portal
            </h1>

            <p className="cliente-dashboard-subtitle">
              Desde acá vas a poder consultar tus facturas, revisar tus pagos y
              hacer seguimiento de tus incidentes, usando la misma cuenta que
              en la app móvil de Medisoft.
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

          {/* COLUMNA DERECHA */}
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

              <p className="cliente-dashboard-summary-text">
                Estos datos son de ejemplo. Más adelante los vamos a conectar
                con tu API real usando los mismos endpoints que la app móvil.
              </p>
            </div>
          </div>
        </section>

        {/* BLOQUE INFERIOR: acciones principales del portal */}
        <section className="cliente-dashboard-actions">
          <h2 className="cliente-dashboard-actions-title">
            ¿Qué querés hacer hoy?
          </h2>

          <div className="cliente-dashboard-actions-grid">
            <button
              type="button"
              className="cliente-dashboard-action-card facturas"
              onClick={() =>
                alert("Más adelante te llevo a la sección de Facturas")
              }
            >
              <h3>Ver mis facturas</h3>
              <p>
                Consultá el detalle de tus facturas, estados y fechas de
                vencimiento.
              </p>
            </button>

            <button
              type="button"
              className="cliente-dashboard-action-card pagos"
              onClick={() =>
                alert("Más adelante te llevo a la sección de Pagos")
              }
            >
              <h3>Ver mis pagos</h3>
              <p>
                Revisá pagos realizados, montos, fechas y métodos utilizados.
              </p>
            </button>

            <button
              type="button"
              className="cliente-dashboard-action-card incidentes"
              onClick={() =>
                alert("Más adelante te llevo a la sección de Incidentes")
              }
            >
              <h3>Incidentes y soporte</h3>
              <p>
                Cargá un nuevo incidente o seguí el estado de los que ya
                reportaste.
              </p>
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
