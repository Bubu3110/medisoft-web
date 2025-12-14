// ===========================================================
// ARCHIVO: Auditoria.jsx
//
// Esta pantalla muestra el registro de auditoría del sistema.
// Acá puedo ver TODAS las acciones que realizaron los usuarios:
//   - Logins
//   - Creación de facturas
//   - Modificación de clientes
//   - Pagos registrados
//   - Cambios de estado en incidentes
//   - Etc.
//
// Funcionalidades:
//   - Ver lista de acciones con filtros
//   - Filtrar por usuario, acción, tabla y fecha
//   - Ver detalle de cada acción (datos anteriores y nuevos)
//   - Ver estadísticas de auditoría
//
// Esto es fundamental para seguridad y control del sistema.
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import "../../styles/adminDashboard.css";

// URL base de la API Laravel
const API_BASE_URL = "https://medisoft.com.ar/medisoft_api_web/medisoft_api_web/public/api";

export default function Auditoria() {
  // =========================================================
  // ESTADOS DEL COMPONENTE
  // =========================================================

  const navigate = useNavigate();

  // Lista de registros de auditoría
  const [registros, setRegistros] = useState([]);

  // Estadísticas de auditoría
  const [estadisticas, setEstadisticas] = useState({
    total: 0,
    hoy: 0,
    semana: 0,
  });

  // Loading mientras cargo datos
  const [isLoading, setIsLoading] = useState(true);

  // Filtros
  const [filtros, setFiltros] = useState({
    accion: "",
    tabla: "",
    fecha_desde: "",
    fecha_hasta: "",
  });

  // Listas para los selects de filtros
  const [tablasDisponibles, setTablasDisponibles] = useState([]);
  const [accionesDisponibles, setAccionesDisponibles] = useState([]);

  // Modal de detalle
  const [showModal, setShowModal] = useState(false);
  const [registroSeleccionado, setRegistroSeleccionado] = useState(null);

  // =========================================================
  // CARGAR DATOS AL MONTAR
  // =========================================================

  useEffect(() => {
    cargarDatos();
    cargarFiltros();
  }, []);

  // =========================================================
  // FUNCIÓN: CARGAR REGISTROS Y ESTADÍSTICAS
  // =========================================================

  const cargarDatos = async () => {
    try {
      setIsLoading(true);

      // Armo la URL con los filtros
      const params = new URLSearchParams();
      if (filtros.accion) params.append('accion', filtros.accion);
      if (filtros.tabla) params.append('tabla', filtros.tabla);
      if (filtros.fecha_desde) params.append('fecha_desde', filtros.fecha_desde);
      if (filtros.fecha_hasta) params.append('fecha_hasta', filtros.fecha_hasta);

      // Cargo registros
      const resRegistros = await fetch(`${API_BASE_URL}/auditoria?${params}`);
      const dataRegistros = await resRegistros.json();

      // Cargo estadísticas
      const resStats = await fetch(`${API_BASE_URL}/auditoria/estadisticas`);
      const dataStats = await resStats.json();

      if (dataRegistros.ok) {
        setRegistros(dataRegistros.data || []);
      }

      if (dataStats.ok) {
        setEstadisticas(dataStats.data);
      }
    } catch (error) {
      console.error("Error cargando auditoría:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // =========================================================
  // FUNCIÓN: CARGAR OPCIONES DE FILTROS
  // =========================================================

  const cargarFiltros = async () => {
    try {
      // Cargo tablas disponibles
      const resTablas = await fetch(`${API_BASE_URL}/auditoria/tablas`);
      const dataTablas = await resTablas.json();
      if (dataTablas.ok) {
        setTablasDisponibles(dataTablas.data || []);
      }

      // Cargo acciones disponibles
      const resAcciones = await fetch(`${API_BASE_URL}/auditoria/acciones`);
      const dataAcciones = await resAcciones.json();
      if (dataAcciones.ok) {
        setAccionesDisponibles(dataAcciones.data || []);
      }
    } catch (error) {
      console.error("Error cargando filtros:", error);
    }
  };

  // =========================================================
  // FUNCIÓN: APLICAR FILTROS
  // =========================================================

  const aplicarFiltros = (e) => {
    e.preventDefault();
    cargarDatos();
  };

  // =========================================================
  // FUNCIÓN: LIMPIAR FILTROS
  // =========================================================

  const limpiarFiltros = () => {
    setFiltros({
      accion: "",
      tabla: "",
      fecha_desde: "",
      fecha_hasta: "",
    });
    // Recargo con filtros vacíos
    setTimeout(() => cargarDatos(), 100);
  };

  // =========================================================
  // FUNCIÓN: FORMATEAR FECHA
  // =========================================================

  const formatFecha = (fecha) => {
    if (!fecha) return "-";
    const d = new Date(fecha);
    return d.toLocaleString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // =========================================================
  // FUNCIÓN: VER DETALLE DE UN REGISTRO
  // =========================================================

  const verDetalle = async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auditoria/${id}`);
      const data = await res.json();

      if (data.ok) {
        setRegistroSeleccionado(data.data);
        setShowModal(true);
      }
    } catch (error) {
      console.error("Error cargando detalle:", error);
    }
  };

  // =========================================================
  // FUNCIÓN: OBTENER COLOR SEGÚN LA ACCIÓN
  // =========================================================

  const getAccionClass = (accion) => {
    const accionLower = accion.toLowerCase();
    if (accionLower.includes('login') || accionLower.includes('ingreso')) {
      return 'accion-login';
    }
    if (accionLower.includes('crear') || accionLower.includes('nuevo') || accionLower.includes('registr')) {
      return 'accion-crear';
    }
    if (accionLower.includes('editar') || accionLower.includes('actualiz') || accionLower.includes('modific')) {
      return 'accion-editar';
    }
    if (accionLower.includes('eliminar') || accionLower.includes('borrar') || accionLower.includes('anular')) {
      return 'accion-eliminar';
    }
    return 'accion-otro';
  };

  // =========================================================
  // RENDER DEL COMPONENTE
  // =========================================================

  return (
    <>
      <Header />

      <main className="admin-dashboard-page">
        {/* =====================================================
            ENCABEZADO
            ===================================================== */}
        <div className="admin-dashboard-header">
          <h1 className="admin-dashboard-title">📋 Auditoría del Sistema</h1>
          <p className="admin-dashboard-subtitle">
            Registro de todas las acciones realizadas en Medisoft
          </p>
        </div>

        {/* =====================================================
            TARJETAS DE ESTADÍSTICAS
            ===================================================== */}
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="admin-stat-icon">📊</div>
            <div className="admin-stat-info">
              <span className="admin-stat-value">{estadisticas.total || 0}</span>
              <span className="admin-stat-label">Total de registros</span>
            </div>
          </div>

          <div className="admin-stat-card stat-success">
            <div className="admin-stat-icon">📅</div>
            <div className="admin-stat-info">
              <span className="admin-stat-value">{estadisticas.hoy || 0}</span>
              <span className="admin-stat-label">Acciones hoy</span>
            </div>
          </div>

          <div className="admin-stat-card stat-warning">
            <div className="admin-stat-icon">📆</div>
            <div className="admin-stat-info">
              <span className="admin-stat-value">{estadisticas.semana || 0}</span>
              <span className="admin-stat-label">Esta semana</span>
            </div>
          </div>
        </div>

        {/* =====================================================
            FILTROS
            ===================================================== */}
        <div className="admin-filtros-container">
          <form className="admin-filtros-form" onSubmit={aplicarFiltros}>
            {/* Filtro por acción */}
            <div className="admin-filtro-group">
              <label>Acción</label>
              <select
                value={filtros.accion}
                onChange={(e) => setFiltros({ ...filtros, accion: e.target.value })}
              >
                <option value="">Todas las acciones</option>
                {accionesDisponibles.map((acc, i) => (
                  <option key={i} value={acc}>{acc}</option>
                ))}
              </select>
            </div>

            {/* Filtro por tabla */}
            <div className="admin-filtro-group">
              <label>Tabla</label>
              <select
                value={filtros.tabla}
                onChange={(e) => setFiltros({ ...filtros, tabla: e.target.value })}
              >
                <option value="">Todas las tablas</option>
                {tablasDisponibles.map((tabla, i) => (
                  <option key={i} value={tabla}>{tabla}</option>
                ))}
              </select>
            </div>

            {/* Filtro fecha desde */}
            <div className="admin-filtro-group">
              <label>Desde</label>
              <input
                type="date"
                value={filtros.fecha_desde}
                onChange={(e) => setFiltros({ ...filtros, fecha_desde: e.target.value })}
              />
            </div>

            {/* Filtro fecha hasta */}
            <div className="admin-filtro-group">
              <label>Hasta</label>
              <input
                type="date"
                value={filtros.fecha_hasta}
                onChange={(e) => setFiltros({ ...filtros, fecha_hasta: e.target.value })}
              />
            </div>

            {/* Botones */}
            <div className="admin-filtro-buttons">
              <button type="submit" className="admin-btn-primary">
                Filtrar
              </button>
              <button type="button" className="admin-btn-secondary" onClick={limpiarFiltros}>
                Limpiar
              </button>
            </div>
          </form>
        </div>

        {/* =====================================================
            TABLA DE REGISTROS
            ===================================================== */}
        <div className="admin-table-container">
          {isLoading ? (
            <div className="admin-loading">Cargando registros de auditoría...</div>
          ) : registros.length === 0 ? (
            <div className="admin-loading">No hay registros para mostrar</div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Fecha/Hora</th>
                  <th>Usuario</th>
                  <th>Acción</th>
                  <th>Tabla</th>
                  <th>Registro</th>
                  <th>IP</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {registros.map((reg) => (
                  <tr key={reg.id}>
                    <td><strong>#{reg.id}</strong></td>
                    <td>{formatFecha(reg.created_at)}</td>
                    <td>
                      {reg.usuario_nombre 
                        ? `${reg.usuario_nombre} ${reg.usuario_apellido || ''}` 
                        : <span className="text-muted">Sistema</span>
                      }
                    </td>
                    <td>
                      <span className={`accion-badge ${getAccionClass(reg.accion)}`}>
                        {reg.accion}
                      </span>
                    </td>
                    <td>{reg.tabla_afectada || '-'}</td>
                    <td>{reg.registro_id || '-'}</td>
                    <td><small>{reg.ip || '-'}</small></td>
                    <td>
                      <button
                        className="admin-btn-small"
                        onClick={() => verDetalle(reg.id)}
                      >
                        Ver
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* =====================================================
            BOTÓN VOLVER
            ===================================================== */}
        <div className="admin-back-section">
          <button
            className="admin-btn-secondary"
            onClick={() => navigate("/admin")}
          >
            ← Volver 
          </button>
        </div>
      </main>

      {/* =========================================================
          MODAL: DETALLE DEL REGISTRO
          ========================================================= */}
      {showModal && registroSeleccionado && (
        <div className="admin-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="admin-modal admin-modal-large" onClick={(e) => e.stopPropagation()}>
            {/* Encabezado */}
            <div className="admin-modal-header">
              <h2>Detalle de Auditoría #{registroSeleccionado.id}</h2>
            </div>

            {/* Información general */}
            <div className="admin-modal-info">
              <p><strong>Fecha:</strong> {formatFecha(registroSeleccionado.created_at)}</p>
              <p>
                <strong>Usuario:</strong>{" "}
                {registroSeleccionado.usuario_nombre
                  ? `${registroSeleccionado.usuario_nombre} ${registroSeleccionado.usuario_apellido || ''} (${registroSeleccionado.usuario_email})`
                  : 'Sistema'
                }
              </p>
              <p><strong>IP:</strong> {registroSeleccionado.ip || 'N/A'}</p>
            </div>

            {/* Acción realizada */}
            <div className="admin-modal-detail">
              <p><strong>Acción:</strong> {registroSeleccionado.accion}</p>
              <p><strong>Tabla afectada:</strong> {registroSeleccionado.tabla_afectada || 'N/A'}</p>
              <p><strong>ID del registro:</strong> {registroSeleccionado.registro_id || 'N/A'}</p>
            </div>

            {/* Datos anteriores */}
            {registroSeleccionado.datos_anteriores && (
              <div className="admin-modal-description">
                <strong>📤 Datos anteriores:</strong>
                <pre className="admin-json-preview">
                  {JSON.stringify(
                    registroSeleccionado.datos_anteriores_parsed || JSON.parse(registroSeleccionado.datos_anteriores),
                    null,
                    2
                  )}
                </pre>
              </div>
            )}

            {/* Datos nuevos */}
            {registroSeleccionado.datos_nuevos && (
              <div className="admin-modal-description">
                <strong>📥 Datos nuevos:</strong>
                <pre className="admin-json-preview">
                  {JSON.stringify(
                    registroSeleccionado.datos_nuevos_parsed || JSON.parse(registroSeleccionado.datos_nuevos),
                    null,
                    2
                  )}
                </pre>
              </div>
            )}

            {/* User Agent */}
            {registroSeleccionado.user_agent && (
              <div className="admin-modal-detail">
                <p><strong>Navegador:</strong></p>
                <small className="text-muted">{registroSeleccionado.user_agent}</small>
              </div>
            )}

            {/* Botón cerrar */}
            <div className="admin-modal-buttons">
              <button
                className="admin-btn-secondary"
                onClick={() => setShowModal(false)}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}