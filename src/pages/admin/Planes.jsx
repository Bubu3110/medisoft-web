// ===========================================================
// ARCHIVO: Planes.jsx
// 
// Muestra los planes disponibles de Medisoft:
//   - Modalidad Licencia Perpetua (compra única)
//   - Modalidad SaaS (suscripción mensual)
//
// Los precios están en USD y no incluyen IVA (21%)
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import "../../styles/adminDashboard.css";

export default function Planes() {
  const navigate = useNavigate();
  
  // Tab activa: "licencia" o "saas"
  const [tabActiva, setTabActiva] = useState("licencia");

  // =========================================================
  // DATOS DE PLANES - LICENCIA PERPETUA
  // =========================================================
  
  const planesLicencia = [
    {
      nombre: "SMALL",
      descripcion: "Hasta 10.000 beneficiarios activos",
      referencia: "Prepagas pequeñas",
      valorLicencia: 200000,
      soporteMensual: 3333,
      color: "#10b981", // verde
    },
    {
      nombre: "MEDIUM",
      descripcion: "Hasta 50.000 beneficiarios activos",
      referencia: "Prepagas medianas",
      valorLicencia: 350000,
      soporteMensual: 5833,
      color: "#3b82f6", // azul
      destacado: true,
    },
    {
      nombre: "ENTERPRISE",
      descripcion: "Sin límite de beneficiarios",
      referencia: "Grandes prepagas con alcance nacional",
      valorLicencia: 500000,
      soporteMensual: 8333,
      color: "#8b5cf6", // violeta
    },
  ];

  // =========================================================
  // DATOS DE PLANES - SAAS
  // =========================================================
  
  const planesSaas = [
    {
      nombre: "SMALL",
      descripcion: "Hasta 10.000 beneficiarios activos",
      referencia: "Prepagas pequeñas",
      alquiler: 4166,
      soporte: 3333,
      servicioSaas: 600,
      totalMensual: 8099,
      color: "#10b981",
    },
    {
      nombre: "MEDIUM",
      descripcion: "Hasta 50.000 beneficiarios activos",
      referencia: "Prepagas medianas",
      alquiler: 7291,
      soporte: 5833,
      servicioSaas: 1000,
      totalMensual: 14124,
      color: "#3b82f6",
      destacado: true,
    },
    {
      nombre: "ENTERPRISE",
      descripcion: "Sin límite de beneficiarios",
      referencia: "Grandes prepagas con alcance nacional",
      alquiler: 10416,
      soporte: 8333,
      servicioSaas: 3500,
      totalMensual: 22249,
      color: "#8b5cf6",
    },
  ];

  // =========================================================
  // FORMATEAR MONEDA
  // =========================================================
  
  const formatUSD = (valor) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(valor);
  };

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <>
      <Header />

      <main className="admin-dashboard-page">
        {/* Encabezado */}
        <div className="admin-dashboard-header">
          <h1 className="admin-dashboard-title">📋 Planes de Medisoft</h1>
          <p className="admin-dashboard-subtitle">
            Modalidades de contratación disponibles para las empresas
          </p>
        </div>

        {/* Tabs */}
        <div className="planes-tabs">
          <button 
            className={`planes-tab ${tabActiva === "licencia" ? "active" : ""}`}
            onClick={() => setTabActiva("licencia")}
          >
            🏢 Licencia Perpetua
          </button>
          <button 
            className={`planes-tab ${tabActiva === "saas" ? "active" : ""}`}
            onClick={() => setTabActiva("saas")}
          >
            ☁️ SaaS (Suscripción)
          </button>
        </div>

        {/* Contenido según tab */}
        {tabActiva === "licencia" ? (
          <>
            {/* Descripción Licencia */}
            <div className="planes-descripcion">
              <h2>Modalidad Licencia Perpetua</h2>
              <p>
                El cliente adquiere una <strong>licencia de uso definitiva</strong> del sistema 
                que incluye la versión web, la aplicación móvil y la base de datos multi-tenant.
              </p>
              <p>
                El paquete contempla: instalación inicial, capacitación del personal y soporte 
                durante el primer año. A partir del segundo año, se abona un <strong>mantenimiento 
                anual del 20%</strong> del valor de la licencia.
              </p>
            </div>

            {/* Cards de planes Licencia */}
            <div className="planes-grid">
              {planesLicencia.map((plan) => (
                <div 
                  key={plan.nombre} 
                  className={`plan-card ${plan.destacado ? "plan-destacado" : ""}`}
                  style={{ borderTopColor: plan.color }}
                >
                  <div className="plan-header" style={{ background: plan.color }}>
                    <h3>{plan.nombre}</h3>
                    <p>{plan.descripcion}</p>
                  </div>
                  <div className="plan-body">
                    <div className="plan-precio">
                      <span className="plan-precio-valor">{formatUSD(plan.valorLicencia)}</span>
                      <span className="plan-precio-periodo">pago único</span>
                    </div>
                    <ul className="plan-features">
                      <li>✅ Licencia definitiva</li>
                      <li>✅ Web + App Móvil + Base de datos</li>
                      <li>✅ Instalación incluida</li>
                      <li>✅ Capacitación incluida</li>
                      <li>✅ Soporte 1er año incluido</li>
                      <li>📅 Soporte anual (año 2+): {formatUSD(plan.soporteMensual * 12)}/año</li>
                    </ul>
                    <p className="plan-referencia">
                      <em>Ideal para: {plan.referencia}</em>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Descripción SaaS */}
            <div className="planes-descripcion">
              <h2>Modalidad SaaS (Software como Servicio)</h2>
              <p>
                Sistema bajo <strong>suscripción mensual</strong>, alojado en la infraestructura 
                de Medisoft. El cliente utiliza la plataforma sin adquirir la licencia definitiva.
              </p>
              <p>
                Medisoft se encarga del alojamiento, mantenimiento, copias de seguridad, 
                actualizaciones y soporte permanente. <strong>Reduce la inversión inicial</strong>.
              </p>
            </div>

            {/* Cards de planes SaaS */}
            <div className="planes-grid">
              {planesSaas.map((plan) => (
                <div 
                  key={plan.nombre} 
                  className={`plan-card ${plan.destacado ? "plan-destacado" : ""}`}
                  style={{ borderTopColor: plan.color }}
                >
                  <div className="plan-header" style={{ background: plan.color }}>
                    <h3>{plan.nombre}</h3>
                    <p>{plan.descripcion}</p>
                  </div>
                  <div className="plan-body">
                    <div className="plan-precio">
                      <span className="plan-precio-valor">{formatUSD(plan.totalMensual)}</span>
                      <span className="plan-precio-periodo">por mes</span>
                    </div>
                    <ul className="plan-features">
                      <li>📦 Alquiler licencia: {formatUSD(plan.alquiler)}/mes</li>
                      <li>🛠️ Soporte técnico: {formatUSD(plan.soporte)}/mes</li>
                      <li>☁️ Servicio SaaS: {formatUSD(plan.servicioSaas)}/mes</li>
                      <li>✅ Hosting incluido</li>
                      <li>✅ Backups automáticos</li>
                      <li>✅ Actualizaciones incluidas</li>
                    </ul>
                    <p className="plan-referencia">
                      <em>Ideal para: {plan.referencia}</em>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Condiciones */}
        <div className="planes-condiciones">
          <h3>📋 Condiciones de venta</h3>
          <ul>
            <li>Precios expresados en <strong>dólares estadounidenses (USD)</strong>.</li>
            <li>El monto en ARS se calcula al tipo de cambio Vendedor del BNA del día hábil anterior.</li>
            <li>Los valores <strong>no incluyen IVA (21%)</strong>.</li>
            <li>Capacitaciones presenciales a más de 30 km: traslado a cargo del cliente.</li>
          </ul>
        </div>

        {/* Botón volver */}
        <div className="admin-back-section">
          <button 
            className="admin-btn-secondary"
            onClick={() => navigate("/admin")}
          >
            ← Volver 
          </button>
        </div>
      </main>

      {/* Estilos específicos de esta página */}
      <style>{`
        .planes-tabs {
          max-width: 1120px;
          margin: 0 auto 30px;
          display: flex;
          gap: 10px;
        }

        .planes-tab {
          flex: 1;
          padding: 16px 24px;
          border: 2px solid #e2e8f0;
          background: #fff;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .planes-tab:hover {
          border-color: #008f7a;
        }

        .planes-tab.active {
          background: #008f7a;
          color: #fff;
          border-color: #008f7a;
        }

        .planes-descripcion {
          max-width: 1120px;
          margin: 0 auto 30px;
          background: #fff;
          padding: 24px;
          border-radius: 16px;
          box-shadow: 0 4px 16px rgba(0, 118, 106, 0.08);
        }

        .planes-descripcion h2 {
          color: #005f5a;
          margin: 0 0 12px;
        }

        .planes-descripcion p {
          color: #64748b;
          margin: 8px 0;
          line-height: 1.6;
        }

        .planes-grid {
          max-width: 1120px;
          margin: 0 auto 30px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
        }

        .plan-card {
          background: #fff;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 4px 16px rgba(0, 118, 106, 0.08);
          border-top: 4px solid #ccc;
          transition: transform 0.2s ease;
        }

        .plan-card:hover {
          transform: translateY(-4px);
        }

        .plan-destacado {
          box-shadow: 0 8px 30px rgba(0, 118, 106, 0.15);
          transform: scale(1.02);
        }

        .plan-header {
          padding: 24px;
          color: #fff;
          text-align: center;
        }

        .plan-header h3 {
          margin: 0 0 8px;
          font-size: 1.5rem;
        }

        .plan-header p {
          margin: 0;
          opacity: 0.9;
          font-size: 0.9rem;
        }

        .plan-body {
          padding: 24px;
        }

        .plan-precio {
          text-align: center;
          margin-bottom: 20px;
        }

        .plan-precio-valor {
          display: block;
          font-size: 2.2rem;
          font-weight: 700;
          color: #005f5a;
        }

        .plan-precio-periodo {
          color: #64748b;
          font-size: 0.9rem;
        }

        .plan-features {
          list-style: none;
          padding: 0;
          margin: 0 0 20px;
        }

        .plan-features li {
          padding: 8px 0;
          border-bottom: 1px solid #f1f5f9;
          color: #334155;
          font-size: 0.95rem;
        }

        .plan-features li:last-child {
          border-bottom: none;
        }

        .plan-referencia {
          text-align: center;
          color: #64748b;
          font-size: 0.85rem;
          margin: 0;
        }

        .planes-condiciones {
          max-width: 1120px;
          margin: 0 auto 30px;
          background: #fef3c7;
          padding: 24px;
          border-radius: 16px;
          border-left: 4px solid #f59e0b;
        }

        .planes-condiciones h3 {
          color: #92400e;
          margin: 0 0 12px;
        }

        .planes-condiciones ul {
          margin: 0;
          padding-left: 20px;
        }

        .planes-condiciones li {
          color: #78350f;
          margin: 8px 0;
          line-height: 1.5;
        }

        @media (max-width: 768px) {
          .planes-tabs {
            flex-direction: column;
          }

          .planes-grid {
            grid-template-columns: 1fr;
          }

          .plan-destacado {
            transform: none;
          }
        }
      `}</style>
    </>
  );
}