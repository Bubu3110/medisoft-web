// ===========================================================
// ARCHIVO: AdminDashboard.jsx
// -----------------------------------------------------------
// Dashboard principal del panel administrativo de Medisoft.
// Desde acá el equipo de Medisoft puede acceder a todas las
// funcionalidades del sistema:
//   - Gestión de empresas (clientes que contratan Medisoft)
//   - Ver planes disponibles (Licencia y SaaS)
//   - Facturación (crear facturas y registrar pagos)
//   - Soporte (gestionar incidentes de clientes)
//   - Auditoría (ver registro de acciones del sistema)
//   - Empleados (gestión del personal de Medisoft)
//
// Muestra estadísticas en tiempo real y accesos rápidos.
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import "../../styles/adminDashboard.css";

// URL de la API Laravel que configuramos en Hostinger
const API_BASE_URL = "https://medisoft.com.ar/medisoft_api_web/medisoft_api_web/public/api";

export default function AdminDashboard() {
  // =========================================================
  // ESTADOS DEL COMPONENTE
  // =========================================================

  // Hook de navegación para moverse entre páginas
  const navigate = useNavigate();
  
  // Estadísticas que muestro en las tarjetas
  const [stats, setStats] = useState({
    totalEmpresas: 0,      // Total de empresas registradas
    empresasActivas: 0,    // Empresas con estado activo
    totalPlanes: 0,        // Cantidad de planes disponibles
    facturasPendientes: 0, // Facturas sin pagar
    incidentesAbiertos: 0, // Incidentes sin resolver
    totalEmpleados: 0,     // Total de empleados
  });

  // Flag para mostrar loading mientras cargo datos
  const [isLoading, setIsLoading] = useState(true);

  // =========================================================
  // CARGAR ESTADÍSTICAS AL MONTAR
  // =========================================================

  // useEffect se ejecuta cuando el componente se monta
  useEffect(() => {
    cargarEstadisticas();
  }, []);

  // =========================================================
  // FUNCIÓN: CARGAR ESTADÍSTICAS DESDE LA API
  // =========================================================

  const cargarEstadisticas = async () => {
    try {
      // Activo el loading
      setIsLoading(true);
      
      // Cargo empresas
      const resEmpresas = await fetch(`${API_BASE_URL}/clientes`);
      const dataEmpresas = await resEmpresas.json();
      
      // Cargo planes
      const resPlanes = await fetch(`${API_BASE_URL}/planes`);
      const dataPlanes = await resPlanes.json();

      // Cargo facturas pendientes
      const resFacturas = await fetch(`${API_BASE_URL}/facturas?estado=pendiente`);
      const dataFacturas = await resFacturas.json();

      // Cargo incidentes abiertos
      const resIncidentes = await fetch(`${API_BASE_URL}/incidentes?estado=abierto`);
      const dataIncidentes = await resIncidentes.json();

      // Cargo empleados
      const resEmpleados = await fetch(`${API_BASE_URL}/empleados`);
      const dataEmpleados = await resEmpleados.json();

      // Proceso los datos y actualizo el estado
      if (dataEmpresas.ok && dataPlanes.ok) {
        const empresas = dataEmpresas.data || [];
        const activas = empresas.filter(e => e.estado !== 'pendiente').length;
        const empleadosActivos = dataEmpleados.ok 
          ? (dataEmpleados.data || []).filter(e => e.estado === 'activo').length 
          : 0;
        
        setStats({
          totalEmpresas: empresas.length,
          empresasActivas: activas,
          totalPlanes: dataPlanes.data?.length || 0,
          facturasPendientes: dataFacturas.ok ? (dataFacturas.data?.length || 0) : 0,
          incidentesAbiertos: dataIncidentes.ok ? (dataIncidentes.data?.length || 0) : 0,
          totalEmpleados: empleadosActivos,
        });
      }
    } catch (error) {
      // Si hay error, lo muestro en consola
      console.error("Error cargando estadísticas:", error);
    } finally {
      // Siempre desactivo el loading al terminar
      setIsLoading(false);
    }
  };

  // =========================================================
  // RENDER DEL COMPONENTE
  // =========================================================

  return (
    <>
      {/* Header principal de Medisoft */}
      <Header />

      <main className="admin-dashboard-page">
        
        {/* =====================================================
            ENCABEZADO DEL DASHBOARD
            ===================================================== */}
        <div className="admin-dashboard-header">
          <div className="admin-dashboard-title-wrap">
            <h1 className="admin-dashboard-title">🏢 Panel Administrativo</h1>
            <p className="admin-dashboard-subtitle">
              Gestión de empresas, facturación, soporte y configuración de Medisoft
            </p>
          </div>
        </div>

        {/* =====================================================
            TARJETAS DE ESTADÍSTICAS
            Muestro números importantes del sistema
            ===================================================== */}
        <div className="admin-stats-grid">
          
          {/* Tarjeta: Total de empresas */}
          <div className="admin-stat-card">
            <div className="admin-stat-icon">🏢</div>
            <div className="admin-stat-info">
              <span className="admin-stat-value">
                {isLoading ? "..." : stats.totalEmpresas}
              </span>
              <span className="admin-stat-label">Empresas registradas</span>
            </div>
          </div>

          {/* Tarjeta: Empresas activas */}
          <div className="admin-stat-card stat-success">
            <div className="admin-stat-icon">✅</div>
            <div className="admin-stat-info">
              <span className="admin-stat-value">
                {isLoading ? "..." : stats.empresasActivas}
              </span>
              <span className="admin-stat-label">Empresas activas</span>
            </div>
          </div>

          {/* Tarjeta: Facturas pendientes */}
          <div className="admin-stat-card stat-warning">
            <div className="admin-stat-icon">💰</div>
            <div className="admin-stat-info">
              <span className="admin-stat-value">
                {isLoading ? "..." : stats.facturasPendientes}
              </span>
              <span className="admin-stat-label">Facturas pendientes</span>
            </div>
          </div>

          {/* Tarjeta: Incidentes abiertos */}
          <div className="admin-stat-card stat-danger">
            <div className="admin-stat-icon">🎧</div>
            <div className="admin-stat-info">
              <span className="admin-stat-value">
                {isLoading ? "..." : stats.incidentesAbiertos}
              </span>
              <span className="admin-stat-label">Incidentes abiertos</span>
            </div>
          </div>

          {/* Tarjeta: Empleados activos */}
          <div className="admin-stat-card">
            <div className="admin-stat-icon">👥</div>
            <div className="admin-stat-info">
              <span className="admin-stat-value">
                {isLoading ? "..." : stats.totalEmpleados}
              </span>
              <span className="admin-stat-label">Empleados activos</span>
            </div>
          </div>
        </div>

        {/* =====================================================
            ACCESOS RÁPIDOS
            Botones grandes para navegar a cada sección
            ===================================================== */}
        <div className="admin-actions-section">
          <h2 className="admin-section-title">Accesos rápidos</h2>
          
          <div className="admin-actions-grid">
            
            {/* =====================
                GESTIÓN DE EMPRESAS
                ===================== */}
            <button
              className="admin-action-card"
              onClick={() => navigate("/admin/empresas")}
            >
              <span className="admin-action-icon">🏢</span>
              <h3>Empresas</h3>
              <p>Ver, crear y editar empresas que contratan Medisoft</p>
            </button>

            {/* =====================
                NUEVA EMPRESA (destacado)
                ===================== */}
            <button
              className="admin-action-card admin-action-highlight"
              onClick={() => navigate("/admin/empresas/nueva")}
            >
              <span className="admin-action-icon">➕</span>
              <h3>Nueva Empresa</h3>
              <p>Registrar una nueva empresa cliente</p>
            </button>

            {/* =====================
                PLANES
                ===================== */}
            <button
              className="admin-action-card"
              onClick={() => navigate("/admin/planes")}
            >
              <span className="admin-action-icon">📋</span>
              <h3>Planes</h3>
              <p>Ver planes de Licencia y SaaS disponibles</p>
            </button>

            {/* =====================
                FACTURACIÓN
                ===================== */}
            <button
              className="admin-action-card"
              onClick={() => navigate("/admin/facturacion")}
            >
              <span className="admin-action-icon">💰</span>
              <h3>Facturación</h3>
              <p>Crear facturas y registrar pagos de clientes</p>
            </button>

            {/* =====================
                SOPORTE / INCIDENTES
                ===================== */}
            <button
              className="admin-action-card"
              onClick={() => navigate("/admin/soporte")}
            >
              <span className="admin-action-icon">🎧</span>
              <h3>Soporte</h3>
              <p>Gestionar incidentes reportados por clientes</p>
            </button>

            {/* =====================
                AUDITORÍA
                ===================== */}
            <button
              className="admin-action-card"
              onClick={() => navigate("/admin/auditoria")}
            >
              <span className="admin-action-icon">📋</span>
              <h3>Auditoría</h3>
              <p>Ver registro de todas las acciones del sistema</p>
            </button>

            {/* =====================
                EMPLEADOS
                ===================== */}
            <button
              className="admin-action-card"
              onClick={() => navigate("/admin/empleados")}
            >
              <span className="admin-action-icon">👥</span>
              <h3>Empleados</h3>
              <p>Gestionar el personal de Medisoft</p>
            </button>

            {/* =====================
                CERRAR SESIÓN
                ===================== */}
            <button
              className="admin-action-card admin-action-logout"
              onClick={() => {
                // Limpio el localStorage y vuelvo al inicio
                localStorage.clear();
                navigate("/");
              }}
            >
              <span className="admin-action-icon">🚪</span>
              <h3>Cerrar sesión</h3>
              <p>Salir del panel administrativo</p>
            </button>
          </div>
        </div>
      </main>
    </>
  );
}