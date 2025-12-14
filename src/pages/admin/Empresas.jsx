// ===========================================================
// ARCHIVO: Empresas.jsx
// 
// Lista de empresas (clientes) que contratan Medisoft.
// Desde aca puedo:
//   - Ver todas las empresas registradas
//   - Filtrar por estado (activa, pendiente)
//   - Ir a crear nueva empresa
//   - Editar una empresa existente
//   - Reenviar credenciales por email
//   - Eliminar empresa (dar de baja)
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import "../../styles/adminDashboard.css";

// URL de la API Laravel
const API_BASE_URL = "https://medisoft.com.ar/medisoft_api_web/medisoft_api_web/public/api";

export default function Empresas() {
  // =========================================================
  // ESTADOS
  // =========================================================
  
  const navigate = useNavigate();
  
  // Lista de empresas desde la API
  const [empresas, setEmpresas] = useState([]);
  
  // Loading mientras cargo
  const [isLoading, setIsLoading] = useState(true);
  
  // Filtro por estado
  const [filtroEstado, setFiltroEstado] = useState("todas");
  
  // Busqueda por texto
  const [busqueda, setBusqueda] = useState("");

  // =========================================================
  // CARGAR EMPRESAS AL MONTAR
  // =========================================================
  
  useEffect(() => {
    cargarEmpresas();
  }, []);

  // Traigo todas las empresas desde la API
  const cargarEmpresas = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`${API_BASE_URL}/clientes`);
      const data = await response.json();
      
      if (data.ok) {
        setEmpresas(data.data || []);
      }
    } catch (error) {
      console.error("Error cargando empresas:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // =========================================================
  // FILTRAR EMPRESAS
  // Aplico filtro por estado y por texto de busqueda
  // =========================================================
  
  const empresasFiltradas = empresas.filter(emp => {
    // Filtro por estado
    if (filtroEstado !== "todas") {
      if (filtroEstado === "activas" && emp.estado === "pendiente") return false;
      if (filtroEstado === "pendientes" && emp.estado !== "pendiente") return false;
    }
    
    // Filtro por busqueda de texto
    if (busqueda) {
      const texto = busqueda.toLowerCase();
      return (
        emp.razon_social?.toLowerCase().includes(texto) ||
        emp.cuit?.includes(texto) ||
        emp.email?.toLowerCase().includes(texto)
      );
    }
    
    return true;
  });

  // =========================================================
  // REENVIAR CREDENCIALES
  // Manda un email con usuario y contrasena al cliente
  // =========================================================
  
  const reenviarCredenciales = async (empresaId) => {
    if (!confirm("¿Reenviar credenciales de acceso por email?")) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/clientes/${empresaId}/reenviar-credenciales`, {
        method: "POST",
      });
      const data = await response.json();
      
      if (data.ok) {
        alert("Credenciales enviadas correctamente");
      } else {
        alert("Error: " + (data.message || "No se pudo enviar"));
      }
    } catch (error) {
      alert("Error de conexion");
    }
  };

  // =========================================================
  // ELIMINAR EMPRESA
  // Doble confirmacion para evitar eliminaciones accidentales
  // =========================================================
  
  const eliminarEmpresa = async (empresaId, razonSocial) => {
    if (!confirm(`¿Estas segura de eliminar la empresa "${razonSocial}"?`)) return;
    if (!confirm("Esta accion no se puede deshacer. ¿Confirmar eliminacion?")) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/clientes/${empresaId}`, {
        method: "DELETE",
      });
      const data = await response.json();
      
      if (data.ok) {
        alert("Empresa eliminada correctamente");
        cargarEmpresas(); // Recargo la lista
      } else {
        alert("Error: " + (data.message || "No se pudo eliminar"));
      }
    } catch (error) {
      alert("Error de conexion");
    }
  };

  // =========================================================
  // FUNCIONES DE FORMATO
  // =========================================================
  
  // Formateo de fecha al estilo argentino
  const formatFecha = (fecha) => {
    if (!fecha || fecha === "0000-00-00") return "-";
    return new Date(fecha).toLocaleDateString('es-AR');
  };

  // Formateo de beneficiarios con separador de miles
  const formatBeneficiarios = (cantidad) => {
    if (!cantidad || cantidad === 0) return "-";
    return cantidad.toLocaleString('es-AR');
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
          <div className="admin-header-row">
            <div>
              <h1 className="admin-dashboard-title">🏢 Empresas</h1>
              <p className="admin-dashboard-subtitle">
                Empresas que contratan los servicios de Medisoft
              </p>
            </div>
            <button 
              className="admin-btn-primary"
              onClick={() => navigate("/admin/empresas/nueva")}
            >
              + Nueva Empresa
            </button>
          </div>
        </div>

        {/* Barra de busqueda y filtros */}
        <div className="admin-filtros-container">
          <div className="admin-filtros-form">
            {/* Busqueda por texto */}
            <div className="admin-filtro-group" style={{ flex: 2 }}>
              <label>Buscar</label>
              <input
                type="text"
                placeholder="Razon social, CUIT/CUIL o email..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>

            {/* Filtro por estado */}
            <div className="admin-filtro-group">
              <label>Estado</label>
              <select
                value={filtroEstado}
                onChange={(e) => setFiltroEstado(e.target.value)}
              >
                <option value="todas">Todas</option>
                <option value="activas">Activas</option>
                <option value="pendientes">Pendientes</option>
              </select>
            </div>
          </div>
        </div>

        {/* Contador de resultados */}
        <div className="admin-filters">
          <span style={{ padding: "10px", color: "#64748b" }}>
            Mostrando {empresasFiltradas.length} de {empresas.length} empresas
          </span>
        </div>

        {/* Tabla de empresas con scroll horizontal */}
        <div className="admin-table-container">
          {isLoading ? (
            <div className="admin-loading">Cargando empresas...</div>
          ) : empresasFiltradas.length === 0 ? (
            <div className="admin-loading">No hay empresas para mostrar</div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Razon Social</th>
                  <th>CUIT/CUIL</th>
                  <th>Email</th>
                  <th>Telefono</th>
                  <th>Direccion</th>
                  <th>Plan</th>
                  <th>Beneficiarios</th>
                  <th>Fecha Contrato</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {empresasFiltradas.map(empresa => (
                  <tr key={empresa.id}>
                    <td><strong>#{empresa.id}</strong></td>
                    <td>{empresa.razon_social}</td>
                    <td>{empresa.cuit}</td>
                    <td>{empresa.email}</td>
                    <td>{empresa.telefono || "-"}</td>
                    <td>{empresa.direccion || "-"}</td>
                    <td>{empresa.plan_nombre || <span className="text-muted">Sin plan</span>}</td>
                    <td>{formatBeneficiarios(empresa.beneficiarios_activos)}</td>
                    <td>{formatFecha(empresa.fecha_contrato)}</td>
                    <td>
                      <span className={`estado-badge ${empresa.estado === "pendiente" ? "estado-pendiente" : "estado-activa"}`}>
                        {empresa.estado || "activa"}
                      </span>
                    </td>
                    <td>
                      <div className="admin-acciones-btns">
                        <button 
                          className="admin-btn-small admin-btn-editar"
                          onClick={() => navigate(`/admin/empresas/editar/${empresa.id}`)}
                          title="Editar empresa"
                        >
                          ✏️ Editar
                        </button>
                        <button 
                          className="admin-btn-small admin-btn-reenviar"
                          onClick={() => reenviarCredenciales(empresa.id)}
                          title="Reenviar credenciales por email"
                        >
                          📧 Reenviar
                        </button>
                        <button 
                          className="admin-btn-small admin-btn-eliminar"
                          onClick={() => eliminarEmpresa(empresa.id, empresa.razon_social)}
                          title="Eliminar empresa"
                        >
                          🗑️ Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Boton volver al dashboard */}
        <div className="admin-back-section">
          <button 
            className="admin-btn-secondary"
            onClick={() => navigate("/admin")}
          >
            ← Volver 
          </button>
        </div>
      </main>

      {/* ======================================= */}
      {/* ESTILOS DE LA TABLA Y ACCIONES         */}
      {/* ======================================= */}
      <style>{`
        .admin-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
        }

        /* Contenedor de la tabla con scroll horizontal */
        .admin-table-container {
          overflow-x: auto;
          margin: 0 20px;
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }

        /* Tabla principal */
        .admin-table {
          width: 100%;
          min-width: 1400px;
          border-collapse: collapse;
        }

        .admin-table th,
        .admin-table td {
          padding: 12px 16px;
          text-align: left;
          border-bottom: 1px solid #e2e8f0;
          white-space: nowrap;
        }

        .admin-table th {
          background: #f8fafc;
          color: #005f5a;
          font-weight: 600;
          font-size: 0.85rem;
          text-transform: uppercase;
          position: sticky;
          top: 0;
        }

        .admin-table tbody tr:hover {
          background: #f1f5f9;
        }

        /* Botones de acciones */
        .admin-acciones-btns {
          display: flex;
          gap: 6px;
          flex-wrap: nowrap;
        }

        .admin-btn-small {
          padding: 6px 10px;
          font-size: 0.8rem;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .admin-btn-editar {
          background: #e0f2fe;
          color: #0369a1;
        }

        .admin-btn-editar:hover {
          background: #bae6fd;
        }

        .admin-btn-reenviar {
          background: #fef3c7;
          color: #92400e;
        }

        .admin-btn-reenviar:hover {
          background: #fde68a;
        }

        .admin-btn-eliminar {
          background: #fee2e2;
          color: #991b1b;
        }

        .admin-btn-eliminar:hover {
          background: #fecaca;
        }

        /* Texto muted para "Sin plan" */
        .text-muted {
          color: #94a3b8;
          font-style: italic;
        }

        /* Badges de estado */
        .estado-badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 500;
          display: inline-block;
        }

        .estado-activa {
          background: #d1fae5;
          color: #065f46;
        }

        .estado-pendiente {
          background: #fef3c7;
          color: #92400e;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .admin-acciones-btns {
            flex-direction: column;
          }

          .admin-btn-small {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>
    </>
  );
}