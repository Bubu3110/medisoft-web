// ===========================================================
// ARCHIVO: Empleados.jsx
// 
// Panel de gestion de empleados de Medisoft.
// 
// Funcionalidades:
//   - Listar todos los empleados
//   - Crear nuevo empleado
//   - Editar empleado existente
//   - Dar de baja empleado
//   - Filtrar por estado y departamento
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import "../../styles/adminDashboard.css";

const API_BASE_URL = "https://medisoft.com.ar/medisoft_api_web/medisoft_api_web/public/api";

export default function Empleados() {
  const navigate = useNavigate();
  
  // Estados
  const [empleados, setEmpleados] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filtroEstado, setFiltroEstado] = useState("todos");
  const [filtroDepartamento, setFiltroDepartamento] = useState("todos");
  const [showModal, setShowModal] = useState(false);
  const [empleadoEditando, setEmpleadoEditando] = useState(null);
  const [mensaje, setMensaje] = useState({ tipo: "", texto: "" });

  // Formulario
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    dni: "",
    cuil: "",
    email: "",
    telefono: "",
    celular: "",
    direccion: "",
    localidad: "",
    provincia: "",
    fecha_nacimiento: "",
    fecha_ingreso: "",
    cargo: "",
    departamento: "",
    tipo_contrato: "efectivo",
    obra_social: "",
    estado: "activo",
    notas: "",
  });

  // Departamentos disponibles
  const departamentos = [
    "Sistemas",
    "Administracion",
    "Ventas",
    "Soporte",
    "RRHH",
    "Direccion",
    "Contabilidad",
  ];

  // Cargos disponibles
  const cargos = [
    "CEO",
    "CTO",
    "Desarrollador Senior",
    "Desarrollador Junior",
    "Analista",
    "Soporte Tecnico",
    "Administrativo",
    "Contador",
    "Recursos Humanos",
    "Ventas",
    "Gerente",
  ];

  useEffect(() => {
    cargarEmpleados();
  }, []);

  const cargarEmpleados = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`${API_BASE_URL}/empleados`);
      const data = await res.json();

      if (data.ok) {
        setEmpleados(data.data || []);
      }
    } catch (error) {
      console.error("Error cargando empleados:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Filtrar empleados
  const empleadosFiltrados = empleados.filter(emp => {
    const cumpleEstado = filtroEstado === "todos" || emp.estado === filtroEstado;
    const cumpleDepto = filtroDepartamento === "todos" || emp.departamento === filtroDepartamento;
    return cumpleEstado && cumpleDepto;
  });

  // Estadisticas
  const totalActivos = empleados.filter(e => e.estado === "activo").length;
  const totalLicencia = empleados.filter(e => e.estado === "licencia").length;
  const totalBaja = empleados.filter(e => e.estado === "baja").length;

  const getEstadoClass = (estado) => {
    switch (estado) {
      case "activo": return "estado-pagada";
      case "licencia": return "estado-pendiente";
      case "baja": return "estado-vencida";
      default: return "";
    }
  };

  const formatFecha = (fecha) => {
    if (!fecha) return "-";
    return new Date(fecha).toLocaleDateString('es-AR');
  };

  // Abrir modal para nuevo empleado
  const abrirModalNuevo = () => {
    setEmpleadoEditando(null);
    setFormData({
      nombre: "",
      apellido: "",
      dni: "",
      cuil: "",
      email: "",
      telefono: "",
      celular: "",
      direccion: "",
      localidad: "",
      provincia: "",
      fecha_nacimiento: "",
      fecha_ingreso: new Date().toISOString().split("T")[0],
      cargo: "",
      departamento: "",
      tipo_contrato: "efectivo",
      obra_social: "",
      estado: "activo",
      notas: "",
    });
    setShowModal(true);
  };

  // Abrir modal para editar
  const abrirModalEditar = (empleado) => {
    setEmpleadoEditando(empleado);
    setFormData({
      nombre: empleado.nombre || "",
      apellido: empleado.apellido || "",
      dni: empleado.dni || "",
      cuil: empleado.cuil || "",
      email: empleado.email || "",
      telefono: empleado.telefono || "",
      celular: empleado.celular || "",
      direccion: empleado.direccion || "",
      localidad: empleado.localidad || "",
      provincia: empleado.provincia || "",
      fecha_nacimiento: empleado.fecha_nacimiento || "",
      fecha_ingreso: empleado.fecha_ingreso || "",
      cargo: empleado.cargo || "",
      departamento: empleado.departamento || "",
      tipo_contrato: empleado.tipo_contrato || "efectivo",
      obra_social: empleado.obra_social || "",
      estado: empleado.estado || "activo",
      notas: empleado.notas || "",
    });
    setShowModal(true);
  };

  // Guardar empleado (crear o editar)
  const handleGuardar = async (e) => {
    e.preventDefault();

    // Validaciones
    if (!formData.nombre || !formData.apellido || !formData.dni || !formData.email) {
      setMensaje({ tipo: "error", texto: "Complete los campos obligatorios" });
      return;
    }

    try {
      const url = empleadoEditando 
        ? `${API_BASE_URL}/empleados/${empleadoEditando.id}`
        : `${API_BASE_URL}/empleados`;
      
      const method = empleadoEditando ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.ok) {
        setMensaje({ 
          tipo: "exito", 
          texto: empleadoEditando 
            ? `Empleado ${formData.nombre} ${formData.apellido} actualizado correctamente`
            : `Empleado ${formData.nombre} ${formData.apellido} creado correctamente`
        });
        setShowModal(false);
        cargarEmpleados();
        setTimeout(() => setMensaje({ tipo: "", texto: "" }), 4000);
      } else {
        setMensaje({ tipo: "error", texto: data.message || "Error al guardar" });
      }
    } catch (error) {
      setMensaje({ tipo: "error", texto: "Error de conexion" });
    }
  };

  // Dar de baja empleado
  const darDeBaja = async (empleado) => {
    if (!confirm(`¿Seguro que desea dar de baja a ${empleado.nombre} ${empleado.apellido}?`)) {
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/empleados/${empleado.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          estado: "baja",
          fecha_egreso: new Date().toISOString().split("T")[0]
        }),
      });

      const data = await res.json();

      if (data.ok) {
        setMensaje({ tipo: "exito", texto: `${empleado.nombre} ${empleado.apellido} dado de baja` });
        cargarEmpleados();
        setTimeout(() => setMensaje({ tipo: "", texto: "" }), 4000);
      }
    } catch (error) {
      setMensaje({ tipo: "error", texto: "Error al dar de baja" });
    }
  };

  return (
    <>
      <Header />

      <main className="admin-dashboard-page">
        {/* Encabezado */}
        <div className="admin-dashboard-header">
          <div className="admin-header-row">
            <div>
              <h1 className="admin-dashboard-title">👥 Empleados</h1>
              <p className="admin-dashboard-subtitle">
                Gestión del personal de Medisoft
              </p>
            </div>
            <button className="admin-btn-primary" onClick={abrirModalNuevo}>
              + Nuevo Empleado
            </button>
          </div>
        </div>

        {/* Mensaje */}
        {mensaje.texto && (
          <div className={`admin-mensaje ${mensaje.tipo}`}>
            {mensaje.texto}
          </div>
        )}

        {/* Estadisticas */}
        <div className="admin-stats-grid">
          <div className="admin-stat-card stat-success">
            <div className="admin-stat-icon">✅</div>
            <div className="admin-stat-info">
              <span className="admin-stat-value">{totalActivos}</span>
              <span className="admin-stat-label">Activos</span>
            </div>
          </div>
          <div className="admin-stat-card stat-warning">
            <div className="admin-stat-icon">⏸️</div>
            <div className="admin-stat-info">
              <span className="admin-stat-value">{totalLicencia}</span>
              <span className="admin-stat-label">En licencia</span>
            </div>
          </div>
          <div className="admin-stat-card stat-danger">
            <div className="admin-stat-icon">❌</div>
            <div className="admin-stat-info">
              <span className="admin-stat-value">{totalBaja}</span>
              <span className="admin-stat-label">Dados de baja</span>
            </div>
          </div>
        </div>

        {/* Filtros */}
        <div className="admin-filters" style={{ gap: '10px', flexWrap: 'wrap' }}>
          <button 
            className={`admin-filter-btn ${filtroEstado === "todos" ? "active" : ""}`}
            onClick={() => setFiltroEstado("todos")}
          >
            Todos ({empleados.length})
          </button>
          <button 
            className={`admin-filter-btn ${filtroEstado === "activo" ? "active" : ""}`}
            onClick={() => setFiltroEstado("activo")}
          >
            Activos ({totalActivos})
          </button>
          <button 
            className={`admin-filter-btn ${filtroEstado === "licencia" ? "active" : ""}`}
            onClick={() => setFiltroEstado("licencia")}
          >
            Licencia ({totalLicencia})
          </button>
          <button 
            className={`admin-filter-btn ${filtroEstado === "baja" ? "active" : ""}`}
            onClick={() => setFiltroEstado("baja")}
          >
            Baja ({totalBaja})
          </button>
          
          <select 
            className="admin-filter-select"
            value={filtroDepartamento}
            onChange={(e) => setFiltroDepartamento(e.target.value)}
            style={{ marginLeft: '20px', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}
          >
            <option value="todos">Todos los departamentos</option>
            {departamentos.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {/* Tabla */}
        <div className="admin-table-container" style={{ overflowX: 'auto' }}>
          {isLoading ? (
            <div className="admin-loading">Cargando empleados...</div>
          ) : empleadosFiltrados.length === 0 ? (
            <div className="admin-loading">No hay empleados para mostrar</div>
          ) : (
            <table className="admin-table" style={{ minWidth: '1200px' }}>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>DNI</th>
                  <th>Email</th>
                  <th>Teléfono</th>
                  <th>Cargo</th>
                  <th>Departamento</th>
                  <th>Ingreso</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {empleadosFiltrados.map(emp => (
                  <tr key={emp.id}>
                    <td><strong>{emp.nombre} {emp.apellido}</strong></td>
                    <td>{emp.dni}</td>
                    <td>{emp.email}</td>
                    <td>{emp.telefono || emp.celular || "-"}</td>
                    <td>{emp.cargo || "-"}</td>
                    <td>{emp.departamento || "-"}</td>
                    <td>{formatFecha(emp.fecha_ingreso)}</td>
                    <td>
                      <span className={`estado-badge ${getEstadoClass(emp.estado)}`}>
                        {emp.estado}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '5px' }}>
                        <button 
                          className="admin-btn-small"
                          onClick={() => abrirModalEditar(emp)}
                        >
                          Editar
                        </button>
                        {emp.estado === "activo" && (
                          <button 
                            className="admin-btn-small admin-btn-danger"
                            onClick={() => darDeBaja(emp)}
                            style={{ background: '#fee2e2', color: '#991b1b' }}
                          >
                            Baja
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Boton volver */}
        <div className="admin-back-section">
          <button className="admin-btn-secondary" onClick={() => navigate("/admin")}>
            ← Volver
          </button>
        </div>
      </main>

      {/* Modal Empleado */}
      {showModal && (
        <div className="admin-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="admin-modal admin-modal-large" onClick={e => e.stopPropagation()} style={{ maxWidth: '700px' }}>
            <h2>{empleadoEditando ? "Editar Empleado" : "Nuevo Empleado"}</h2>
            
            <form onSubmit={handleGuardar}>
              {/* Datos personales */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div className="admin-form-group">
                  <label>Nombre *</label>
                  <input
                    type="text"
                    value={formData.nombre}
                    onChange={e => setFormData({...formData, nombre: e.target.value})}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Apellido *</label>
                  <input
                    type="text"
                    value={formData.apellido}
                    onChange={e => setFormData({...formData, apellido: e.target.value})}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>DNI *</label>
                  <input
                    type="text"
                    value={formData.dni}
                    onChange={e => setFormData({...formData, dni: e.target.value.replace(/[^0-9]/g, "")})}
                    maxLength={8}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>CUIL</label>
                  <input
                    type="text"
                    placeholder="20-12345678-9"
                    value={formData.cuil}
                    onChange={e => setFormData({...formData, cuil: e.target.value})}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Teléfono</label>
                  <input
                    type="text"
                    value={formData.telefono}
                    onChange={e => setFormData({...formData, telefono: e.target.value.replace(/[^0-9]/g, "")})}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Celular</label>
                  <input
                    type="text"
                    value={formData.celular}
                    onChange={e => setFormData({...formData, celular: e.target.value.replace(/[^0-9]/g, "")})}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Fecha de Nacimiento</label>
                  <input
                    type="date"
                    value={formData.fecha_nacimiento}
                    onChange={e => setFormData({...formData, fecha_nacimiento: e.target.value})}
                  />
                </div>
              </div>

              {/* Direccion */}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '15px', marginTop: '15px' }}>
                <div className="admin-form-group">
                  <label>Dirección</label>
                  <input
                    type="text"
                    value={formData.direccion}
                    onChange={e => setFormData({...formData, direccion: e.target.value})}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Localidad</label>
                  <input
                    type="text"
                    value={formData.localidad}
                    onChange={e => setFormData({...formData, localidad: e.target.value})}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Provincia</label>
                  <input
                    type="text"
                    value={formData.provincia}
                    onChange={e => setFormData({...formData, provincia: e.target.value})}
                  />
                </div>
              </div>

              {/* Datos laborales */}
              <h3 style={{ marginTop: '20px', marginBottom: '15px', color: '#005f5a' }}>Datos Laborales</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div className="admin-form-group">
                  <label>Cargo *</label>
                  <select
                    value={formData.cargo}
                    onChange={e => setFormData({...formData, cargo: e.target.value})}
                    required
                  >
                    <option value="">Seleccionar...</option>
                    {cargos.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="admin-form-group">
                  <label>Departamento *</label>
                  <select
                    value={formData.departamento}
                    onChange={e => setFormData({...formData, departamento: e.target.value})}
                    required
                  >
                    <option value="">Seleccionar...</option>
                    {departamentos.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div className="admin-form-group">
                  <label>Fecha de Ingreso *</label>
                  <input
                    type="date"
                    value={formData.fecha_ingreso}
                    onChange={e => setFormData({...formData, fecha_ingreso: e.target.value})}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Tipo de Contrato</label>
                  <select
                    value={formData.tipo_contrato}
                    onChange={e => setFormData({...formData, tipo_contrato: e.target.value})}
                  >
                    <option value="efectivo">Efectivo</option>
                    <option value="contrato">Contrato</option>
                    <option value="pasantia">Pasantía</option>
                    <option value="freelance">Freelance</option>
                  </select>
                </div>
                <div className="admin-form-group">
                  <label>Obra Social</label>
                  <input
                    type="text"
                    value={formData.obra_social}
                    onChange={e => setFormData({...formData, obra_social: e.target.value})}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Estado</label>
                  <select
                    value={formData.estado}
                    onChange={e => setFormData({...formData, estado: e.target.value})}
                  >
                    <option value="activo">Activo</option>
                    <option value="licencia">En Licencia</option>
                    <option value="baja">Baja</option>
                  </select>
                </div>
              </div>

              {/* Notas */}
              <div className="admin-form-group" style={{ marginTop: '15px' }}>
                <label>Notas</label>
                <textarea
                  rows={3}
                  value={formData.notas}
                  onChange={e => setFormData({...formData, notas: e.target.value})}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
              </div>

              <div className="admin-modal-buttons">
                <button type="button" className="admin-btn-secondary" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  {empleadoEditando ? "Guardar Cambios" : "Crear Empleado"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Estilos adicionales */}
      <style>{`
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
      `}</style>
    </>
  );
}