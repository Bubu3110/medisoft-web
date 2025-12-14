// ===========================================================
// ARCHIVO: ClientePerfil.jsx
// -----------------------------------------------------------
// Página donde el cliente ve sus datos personales.
// Por ahora es solo lectura, más adelante se puede agregar
// la opción de editar.
//
// Autor: Micaela Bugueyro
// ===========================================================

import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import { useAuth } from "../../context/AuthContext";
import "../../styles/clientePerfil.css";

export default function ClientePerfil() {
  const navigate = useNavigate();
  const { user, cliente } = useAuth();

  // Armo los datos del perfil con lo que tenga disponible
  const perfil = {
    nombre: user?.nombre || cliente?.razon_social || "-",
    email: user?.email || cliente?.email || "-",
    telefono: user?.telefono || cliente?.telefono || "-",
    dni: user?.dni || user?.cuit || cliente?.cuit || "-",
    razonSocial: cliente?.razon_social || user?.nombre || "-",
    plan: cliente?.plan_actual || user?.plan || "Start",
  };

  // ===========================================================
  // Volver al dashboard
  // ===========================================================
  const volverAlDashboard = () => {
    navigate("/cliente");
  };

  // ===========================================================
  // RENDER
  // ===========================================================
  return (
    <>
      <Header />

      <main className="cliente-perfil-page">
        {/* Encabezado */}
        <div className="cliente-perfil-header">
          <button className="btn-volver" onClick={volverAlDashboard}>
            ← Volver
          </button>
          <div className="cliente-perfil-title-wrap">
            <h1 className="cliente-perfil-title">👤 Mi Perfil</h1>
            <p className="cliente-perfil-subtitle">
              Consultá tus datos personales y de contacto.
            </p>
          </div>
        </div>

        {/* Contenido */}
        <div className="cliente-perfil-content">
          {/* Card principal con avatar */}
          <div className="perfil-card">
            {/* Avatar */}
            <div className="perfil-avatar-section">
              <div className="perfil-avatar">
                {perfil.nombre?.charAt(0)?.toUpperCase() || "U"}
              </div>
              <h2 className="perfil-nombre">{perfil.nombre}</h2>
              <span className="perfil-plan">Plan {perfil.plan}</span>
            </div>

            {/* Datos */}
            <div className="perfil-datos">
              <div className="perfil-dato">
                <span className="dato-icon">📧</span>
                <div className="dato-info">
                  <span className="dato-label">Email</span>
                  <span className="dato-valor">{perfil.email}</span>
                </div>
              </div>

              <div className="perfil-dato">
                <span className="dato-icon">📱</span>
                <div className="dato-info">
                  <span className="dato-label">Teléfono</span>
                  <span className="dato-valor">{perfil.telefono}</span>
                </div>
              </div>

              <div className="perfil-dato">
                <span className="dato-icon">🪪</span>
                <div className="dato-info">
                  <span className="dato-label">DNI / CUIT</span>
                  <span className="dato-valor">{perfil.dni}</span>
                </div>
              </div>

              <div className="perfil-dato">
                <span className="dato-icon">🏢</span>
                <div className="dato-info">
                  <span className="dato-label">Razón Social</span>
                  <span className="dato-valor">{perfil.razonSocial}</span>
                </div>
              </div>
            </div>

            {/* Acciones */}
            <div className="perfil-acciones">
              <button
                className="btn-perfil btn-editar"
                onClick={() => alert("Edición de perfil próximamente")}
              >
                ✏️ Editar datos
              </button>
              <button
                className="btn-perfil btn-password"
                onClick={() => navigate("/cliente/olvide-password")}
              >
                🔐 Cambiar contraseña
              </button>
            </div>
          </div>

          {/* Card de información adicional */}
          <div className="perfil-info-card">
            <h3>ℹ️ Información</h3>
            <p>
              Para modificar datos como tu razón social o CUIT, contactá al
              equipo de soporte de Medisoft a través de la sección de{" "}
              <strong>Incidentes</strong> o por email a{" "}
              <strong>contacto@medisoft.com.ar</strong>.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}