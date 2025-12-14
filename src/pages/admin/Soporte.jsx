// ===========================================================
// ARCHIVO: Soporte.jsx
// 
// Este archivo maneja la gestion de incidentes/tickets de soporte
// desde el panel administrativo de Medisoft.
// 
// Funcionalidades:
//   - Ver todos los incidentes reportados por clientes
//   - Filtrar por estado (abierto, en proceso, cerrado)
//   - Cambiar estado de los incidentes
//   - Ver detalles y adjuntos (fotos) que subio el cliente
//   - Campanita de notificacion para incidentes nuevos
//   - Mensaje de exito/error en pantalla (no alert)
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import "../../styles/adminDashboard.css";

// URL base de la API Laravel que configuramos en Hostinger
const API_BASE_URL = "https://medisoft.com.ar/medisoft_api_web/medisoft_api_web/public/api";

export default function Soporte() {
  // =========================================================
  // ESTADOS DEL COMPONENTE
  // =========================================================
  
  const navigate = useNavigate();
  
  // Lista de incidentes que cargo desde la API
  const [incidentes, setIncidentes] = useState([]);
  
  // Flag para mostrar el spinner mientras cargo datos
  const [isLoading, setIsLoading] = useState(true);
  
  // Filtro actual: "todos", "abierto", "en_proceso", "cerrado"
  const [filtroEstado, setFiltroEstado] = useState("todos");
  
  // Incidente seleccionado para ver detalles
  const [incidenteSeleccionado, setIncidenteSeleccionado] = useState(null);
  
  // Controla si muestro el modal de detalles
  const [showModal, setShowModal] = useState(false);

  // Mensaje de exito/error que se muestra en pantalla
  const [mensaje, setMensaje] = useState({ tipo: "", texto: "" });

  // Contador de incidentes nuevos (abiertos en las ultimas 24hs)
  const [incidentesNuevos, setIncidentesNuevos] = useState(0);

  // =========================================================
  // CARGAR DATOS AL MONTAR EL COMPONENTE
  // =========================================================
  
  useEffect(() => {
    cargarIncidentes();
    
    // Verificar cada 30 segundos si hay incidentes nuevos
    const intervalo = setInterval(() => {
      cargarIncidentes();
    }, 30000);

    return () => clearInterval(intervalo);
  }, []);

  // =========================================================
  // FUNCIÓN: CARGAR INCIDENTES DESDE LA API
  // =========================================================
  
  const cargarIncidentes = async () => {
    try {
      setIsLoading(true);
      
      const response = await fetch(`${API_BASE_URL}/incidentes`);
      const data = await response.json();

      if (data.ok) {
        const listaIncidentes = data.data || [];
        setIncidentes(listaIncidentes);
        
        // Contar incidentes nuevos (abiertos en las ultimas 24 horas)
        const ahora = new Date();
        const hace24hs = new Date(ahora.getTime() - 24 * 60 * 60 * 1000);
        const nuevos = listaIncidentes.filter(inc => {
          const fechaCreacion = new Date(inc.fecha_creacion || inc.created_at);
          return inc.estado === "abierto" && fechaCreacion > hace24hs;
        });
        setIncidentesNuevos(nuevos.length);
      }
    } catch (error) {
      console.error("Error cargando incidentes:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // =========================================================
  // FILTRAR INCIDENTES SEGÚN EL ESTADO SELECCIONADO
  // =========================================================
  
  const incidentesFiltrados = filtroEstado === "todos" 
    ? incidentes 
    : incidentes.filter(inc => inc.estado === filtroEstado);

  // =========================================================
  // FUNCIÓN: OBTENER CLASE CSS SEGÚN EL ESTADO
  // =========================================================
  
  const getEstadoClass = (estado) => {
    switch (estado) {
      case "abierto": 
        return "estado-vencida";      // Rojo - urgente
      case "en_proceso": 
        return "estado-pendiente";    // Amarillo - en trabajo
      case "cerrado": 
        return "estado-pagada";       // Verde - resuelto
      case "pendiente_cliente": 
        return "estado-pendiente";    // Amarillo - esperando cliente
      default: 
        return "";
    }
  };

  // =========================================================
  // FUNCIÓN: FORMATEAR ESTADO PARA MOSTRAR
  // =========================================================
  
  const formatEstado = (estado) => {
    switch (estado) {
      case "abierto": return "Abierto";
      case "en_proceso": return "En Proceso";
      case "cerrado": return "Cerrado";
      case "pendiente_cliente": return "Pendiente Cliente";
      default: return estado;
    }
  };

  // =========================================================
  // FUNCIÓN: FORMATEAR FECHA Y HORA PARA MOSTRAR
  // =========================================================
  
  const formatFecha = (fecha) => {
    if (!fecha) return "-";
    return new Date(fecha).toLocaleDateString('es-AR');
  };

  const formatFechaHora = (fecha) => {
    if (!fecha) return "-";
    const f = new Date(fecha);
    return f.toLocaleDateString('es-AR') + " " + f.toLocaleTimeString('es-AR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  // =========================================================
  // FUNCIÓN: CAMBIAR ESTADO DE UN INCIDENTE
  // =========================================================
  
  const cambiarEstado = async (incidenteId, nuevoEstado) => {
    try {
      const response = await fetch(`${API_BASE_URL}/incidentes/${incidenteId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ estado: nuevoEstado }),
      });
      
      const data = await response.json();
      
      if (data.ok) {
        // Mostrar mensaje en pantalla
        setMensaje({ tipo: "exito", texto: `Estado actualizado a "${formatEstado(nuevoEstado)}"` });
        cargarIncidentes();
        setShowModal(false);
        
        // Limpiar mensaje despues de 4 segundos
        setTimeout(() => setMensaje({ tipo: "", texto: "" }), 4000);
      } else {
        setMensaje({ tipo: "error", texto: data.message || "No se pudo actualizar" });
      }
    } catch (error) {
      setMensaje({ tipo: "error", texto: "Error de conexion" });
    }
  };

  // =========================================================
  // FUNCIÓN: ABRIR MODAL DE DETALLES
  // =========================================================
  
  const verDetalle = (incidente) => {
    setIncidenteSeleccionado(incidente);
    setShowModal(true);
  };

  // =========================================================
  // ESTADÍSTICAS RÁPIDAS
  // =========================================================
  
  const ticketsAbiertos = incidentes.filter(i => i.estado === "abierto").length;
  const ticketsEnProceso = incidentes.filter(i => i.estado === "en_proceso").length;
  const ticketsCerrados = incidentes.filter(i => i.estado === "cerrado").length;

  // =========================================================
  // RENDER DEL COMPONENTE
  // =========================================================

  return (
    <>
      <Header />

      <main className="admin-dashboard-page">
        
        {/* =====================================================
            ENCABEZADO DE LA PÁGINA CON CAMPANITA
            ===================================================== */}
        <div className="admin-dashboard-header">
          <div className="admin-header-row">
            <div>
              <h1 className="admin-dashboard-title">🎧 Soporte Técnico</h1>
              <p className="admin-dashboard-subtitle">
                Gestión de incidentes reportados por las empresas clientes
              </p>
            </div>
            
            {/* Campanita de notificacion */}
            <div className="admin-notificacion-container">
              <div className="admin-campanita" title={`${incidentesNuevos} incidente(s) nuevo(s)`}>
                🔔
                {incidentesNuevos > 0 && (
                  <span className="admin-campanita-badge">{incidentesNuevos}</span>
                )}
              </div>
              {incidentesNuevos > 0 && (
                <span className="admin-notificacion-texto">
                  {incidentesNuevos} incidente{incidentesNuevos > 1 ? 's' : ''} nuevo{incidentesNuevos > 1 ? 's' : ''} en las últimas 24hs
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Mensaje de exito/error */}
        {mensaje.texto && (
          <div className={`admin-mensaje ${mensaje.tipo}`}>
            {mensaje.texto}
          </div>
        )}

        {/* =====================================================
            TARJETAS DE ESTADÍSTICAS
            ===================================================== */}
        <div className="admin-stats-grid">
          
          <div className="admin-stat-card stat-danger">
            <div className="admin-stat-icon">🔴</div>
            <div className="admin-stat-info">
              <span className="admin-stat-value">{ticketsAbiertos}</span>
              <span className="admin-stat-label">Tickets abiertos</span>
            </div>
          </div>

          <div className="admin-stat-card stat-warning">
            <div className="admin-stat-icon">🟡</div>
            <div className="admin-stat-info">
              <span className="admin-stat-value">{ticketsEnProceso}</span>
              <span className="admin-stat-label">En proceso</span>
            </div>
          </div>

          <div className="admin-stat-card stat-success">
            <div className="admin-stat-icon">🟢</div>
            <div className="admin-stat-info">
              <span className="admin-stat-value">{ticketsCerrados}</span>
              <span className="admin-stat-label">Resueltos</span>
            </div>
          </div>
        </div>

        {/* =====================================================
            FILTROS POR ESTADO
            ===================================================== */}
        <div className="admin-filters">
          <button 
            className={`admin-filter-btn ${filtroEstado === "todos" ? "active" : ""}`}
            onClick={() => setFiltroEstado("todos")}
          >
            Todos ({incidentes.length})
          </button>
          <button 
            className={`admin-filter-btn ${filtroEstado === "abierto" ? "active" : ""}`}
            onClick={() => setFiltroEstado("abierto")}
          >
            Abiertos ({ticketsAbiertos})
          </button>
          <button 
            className={`admin-filter-btn ${filtroEstado === "en_proceso" ? "active" : ""}`}
            onClick={() => setFiltroEstado("en_proceso")}
          >
            En Proceso ({ticketsEnProceso})
          </button>
          <button 
            className={`admin-filter-btn ${filtroEstado === "cerrado" ? "active" : ""}`}
            onClick={() => setFiltroEstado("cerrado")}
          >
            Cerrados ({ticketsCerrados})
          </button>
        </div>

        {/* =====================================================
            TABLA DE INCIDENTES
            ===================================================== */}
        <div className="admin-table-container" style={{ overflowX: 'auto' }}>
          {isLoading ? (
            <div className="admin-loading">Cargando incidentes...</div>
          ) : incidentesFiltrados.length === 0 ? (
            <div className="admin-loading">No hay incidentes para mostrar</div>
          ) : (
            <table className="admin-table" style={{ minWidth: '1000px' }}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Empresa</th>
                  <th>Título</th>
                  <th>Motivo</th>
                  <th>Fecha y Hora</th>
                  <th>Estado</th>
                  <th>Adjunto</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {incidentesFiltrados.map(incidente => {
                  // Verifico si es un incidente nuevo (menos de 24hs)
                  const ahora = new Date();
                  const hace24hs = new Date(ahora.getTime() - 24 * 60 * 60 * 1000);
                  const fechaCreacion = new Date(incidente.fecha_creacion || incidente.created_at);
                  const esNuevo = incidente.estado === "abierto" && fechaCreacion > hace24hs;
                  
                  return (
                    <tr key={incidente.id} className={esNuevo ? "fila-nueva" : ""}>
                      <td>
                        <strong>#{incidente.id}</strong>
                        {esNuevo && <span className="badge-nuevo">NUEVO</span>}
                      </td>
                      <td>{incidente.razon_social || "N/A"}</td>
                      <td>{incidente.titulo || "-"}</td>
                      <td>{incidente.motivo}</td>
                      <td>{formatFechaHora(incidente.fecha_creacion || incidente.created_at)}</td>
                      <td>
                        <span className={`estado-badge ${getEstadoClass(incidente.estado)}`}>
                          {formatEstado(incidente.estado)}
                        </span>
                      </td>
                      <td>
                        {incidente.adjunto_path ? (
                          <a 
                            href={`https://medisoft.com.ar/medisoft_api/uploads/${incidente.adjunto_path}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="admin-link-adjunto"
                            title="Ver adjunto"
                          >
                            📎 Ver
                          </a>
                        ) : (
                          <span className="text-muted">-</span>
                        )}
                      </td>
                      <td>
                        <button 
                          className="admin-btn-small"
                          onClick={() => verDetalle(incidente)}
                        >
                          Ver detalle
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* =====================================================
            BOTÓN VOLVER AL DASHBOARD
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
          MODAL: DETALLE DEL INCIDENTE
          ========================================================= */}
      {showModal && incidenteSeleccionado && (
        <div className="admin-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="admin-modal admin-modal-large" onClick={e => e.stopPropagation()}>
            
            <div className="admin-modal-header">
              <h2>Incidente #{incidenteSeleccionado.id}</h2>
              <span className={`estado-badge ${getEstadoClass(incidenteSeleccionado.estado)}`}>
                {formatEstado(incidenteSeleccionado.estado)}
              </span>
            </div>

            <div className="admin-modal-info">
              <p><strong>Empresa:</strong> {incidenteSeleccionado.razon_social || "N/A"}</p>
              <p><strong>Email:</strong> {incidenteSeleccionado.cliente_email || "N/A"}</p>
              <p><strong>Fecha y hora:</strong> {formatFechaHora(incidenteSeleccionado.fecha_creacion || incidenteSeleccionado.created_at)}</p>
            </div>

            <div className="admin-modal-detail">
              <p><strong>Título:</strong> {incidenteSeleccionado.titulo || "Sin título"}</p>
              <p><strong>Motivo:</strong> {incidenteSeleccionado.motivo}</p>
              <p><strong>Tipo:</strong> {incidenteSeleccionado.tipo || "No especificado"}</p>
              
              <div className="admin-modal-description">
                <strong>Descripción:</strong>
                <p>{incidenteSeleccionado.descripcion || "Sin descripción"}</p>
              </div>

              {/* Adjunto del cliente */}
              {incidenteSeleccionado.adjunto_path && (
                <div className="admin-modal-adjunto">
                  <strong>📎 Archivo adjunto:</strong>
                  <div className="admin-adjunto-preview">
                    <img 
                      src={`https://medisoft.com.ar/medisoft_api/uploads/${incidenteSeleccionado.adjunto_path}`}
                      alt="Adjunto del incidente"
                      style={{ maxWidth: '100%', maxHeight: '300px', borderRadius: '8px', marginTop: '10px' }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                  <a 
                    href={`https://medisoft.com.ar/medisoft_api/uploads/${incidenteSeleccionado.adjunto_path}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="admin-btn-small"
                    style={{ marginTop: '10px', display: 'inline-block' }}
                  >
                    Descargar archivo
                  </a>
                </div>
              )}
            </div>

            {/* Acciones: Cambiar estado */}
            <div className="admin-modal-actions">
              <p><strong>Cambiar estado:</strong></p>
              <div className="admin-estado-buttons">
                {incidenteSeleccionado.estado !== "abierto" && (
                  <button 
                    className="admin-btn-estado abierto"
                    onClick={() => cambiarEstado(incidenteSeleccionado.id, "abierto")}
                  >
                    Marcar como Abierto
                  </button>
                )}
                {incidenteSeleccionado.estado !== "en_proceso" && (
                  <button 
                    className="admin-btn-estado en-proceso"
                    onClick={() => cambiarEstado(incidenteSeleccionado.id, "en_proceso")}
                  >
                    Marcar En Proceso
                  </button>
                )}
                {incidenteSeleccionado.estado !== "cerrado" && (
                  <button 
                    className="admin-btn-estado cerrado"
                    onClick={() => cambiarEstado(incidenteSeleccionado.id, "cerrado")}
                  >
                    Marcar como Cerrado
                  </button>
                )}
              </div>
            </div>

            <div className="admin-modal-buttons">
              <button 
                type="button" 
                className="admin-btn-secondary" 
                onClick={() => setShowModal(false)}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          ESTILOS ADICIONALES
          ========================================================= */}
      <style>{`
        .admin-notificacion-container {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .admin-campanita {
          position: relative;
          font-size: 1.8rem;
          cursor: pointer;
          animation: campana 1s ease-in-out infinite;
        }

        .admin-campanita-badge {
          position: absolute;
          top: -5px;
          right: -8px;
          background: #dc2626;
          color: white;
          font-size: 0.7rem;
          font-weight: bold;
          padding: 2px 6px;
          border-radius: 50%;
          min-width: 18px;
          text-align: center;
        }

        .admin-notificacion-texto {
          background: #fef3c7;
          color: #92400e;
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 0.85rem;
          font-weight: 500;
        }

        @keyframes campana {
          0%, 100% { transform: rotate(0); }
          25% { transform: rotate(10deg); }
          75% { transform: rotate(-10deg); }
        }

        .fila-nueva {
          background: #fef3c7 !important;
        }

        .badge-nuevo {
          background: #dc2626;
          color: white;
          font-size: 0.65rem;
          padding: 2px 6px;
          border-radius: 4px;
          margin-left: 8px;
          font-weight: bold;
          animation: parpadeo 1s ease-in-out infinite;
        }

        @keyframes parpadeo {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .admin-link-adjunto {
          color: #005f5a;
          text-decoration: none;
          font-weight: 500;
        }

        .admin-link-adjunto:hover {
          text-decoration: underline;
        }

        .admin-mensaje {
          max-width: 1200px;
          margin: 0 20px 20px;
          padding: 16px 20px;
          border-radius: 12px;
          font-weight: 500;
        }

        .admin-mensaje.exito {
          background: #d1fae5;
          color: #065f46;
          border: 1px solid #10b981;
        }

        .admin-mensaje.error {
          background: #fee2e2;
          color: #991b1b;
          border: 1px solid #f87171;
        }

        .admin-modal-adjunto {
          margin-top: 20px;
          padding: 15px;
          background: #f8fafc;
          border-radius: 10px;
        }

        .admin-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .admin-modal-info {
          background: #f0fdf4;
          padding: 15px;
          border-radius: 10px;
          margin-bottom: 20px;
        }

        .admin-modal-info p {
          margin: 5px 0;
        }

        .admin-modal-detail h3 {
          color: #005f5a;
          margin-bottom: 15px;
        }

        .admin-modal-description {
          background: #fff;
          border: 1px solid #e2e8f0;
          padding: 15px;
          border-radius: 10px;
          margin-top: 15px;
        }

        .admin-modal-actions {
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid #e2e8f0;
        }

        .admin-estado-buttons {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 10px;
        }

        .admin-btn-estado {
          padding: 10px 16px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.2s;
        }

        .admin-btn-estado.abierto {
          background: #fee2e2;
          color: #991b1b;
        }

        .admin-btn-estado.en-proceso {
          background: #fef3c7;
          color: #92400e;
        }

        .admin-btn-estado.cerrado {
          background: #d1fae5;
          color: #065f46;
        }

        .admin-btn-estado:hover {
          transform: translateY(-2px);
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
      `}</style>
    </>
  );
}