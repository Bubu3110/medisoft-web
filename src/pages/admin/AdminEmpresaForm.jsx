// ===========================================================
// ARCHIVO: AdminEmpresaForm.jsx
// 
// Formulario para crear o editar empresas clientes de Medisoft.
// 
// Funcionalidades:
//   - Crear nueva empresa
//   - Editar empresa existente (si viene ID en la URL)
//   - Seleccionar plan y modalidad
//   - Validar limite de beneficiarios segun plan
//   - Envio automatico de credenciales por email
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../../components/Header";
import "../../styles/adminDashboard.css";

// URL de la API Laravel
const API_BASE_URL = "https://medisoft.com.ar/medisoft_api_web/medisoft_api_web/public/api";

export default function AdminEmpresaForm() {
  // =========================================================
  // ESTADOS
  // =========================================================
  
  const navigate = useNavigate();
  
  // Si viene ID en la URL, es edicion; si no, es creacion
  const { id } = useParams();
  const esEdicion = !!id;
  
  // Lista de planes para el select
  const [planes, setPlanes] = useState([]);
  
  // Loading
  const [isLoading, setIsLoading] = useState(false);
  const [cargandoDatos, setCargandoDatos] = useState(esEdicion);
  
  // Datos del formulario
  const [formData, setFormData] = useState({
    razon_social: "",
    nombre_fantasia: "",
    cuit: "",
    email: "",
    telefono: "",
    direccion: "",
    localidad: "",
    provincia: "",
    plan_id: "",
    modalidad_contratada: "saas",
    beneficiarios_activos: "",
    fecha_contrato: new Date().toISOString().split("T")[0],
  });
  
  // Errores de validacion
  const [errores, setErrores] = useState({});
  
  // Mensaje de exito/error
  const [mensaje, setMensaje] = useState({ tipo: "", texto: "" });

  // =========================================================
  // CARGAR PLANES Y DATOS DE EMPRESA (SI ES EDICION)
  // =========================================================
  
  useEffect(() => {
    cargarPlanes();
    if (esEdicion) {
      cargarEmpresa();
    }
  }, [id]);

  // Cargo los planes disponibles desde la API
  const cargarPlanes = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/planes`);
      const data = await response.json();
      if (data.ok) {
        setPlanes(data.data || []);
      }
    } catch (error) {
      console.error("Error cargando planes:", error);
    }
  };

  // Si es edicion, cargo los datos de la empresa
  const cargarEmpresa = async () => {
    try {
      setCargandoDatos(true);
      const response = await fetch(`${API_BASE_URL}/clientes/${id}`);
      const data = await response.json();
      
      if (data.ok && data.data) {
        const emp = data.data;
        setFormData({
          razon_social: emp.razon_social || "",
          nombre_fantasia: emp.nombre_fantasia || "",
          cuit: emp.cuit || "",
          email: emp.email || "",
          telefono: emp.telefono || "",
          direccion: emp.direccion || "",
          localidad: emp.localidad || "",
          provincia: emp.provincia || "",
          plan_id: emp.plan_id || "",
          modalidad_contratada: emp.modalidad_contratada || "saas",
          beneficiarios_activos: emp.beneficiarios_activos ? emp.beneficiarios_activos.toString() : "",
          fecha_contrato: emp.fecha_contrato || new Date().toISOString().split("T")[0],
        });
      }
    } catch (error) {
      console.error("Error cargando empresa:", error);
      setMensaje({ tipo: "error", texto: "Error al cargar los datos de la empresa" });
    } finally {
      setCargandoDatos(false);
    }
  };

  // =========================================================
  // OBTENER LIMITE DE BENEFICIARIOS DEL PLAN SELECCIONADO
  // =========================================================
  
  const getLimiteBeneficiarios = () => {
    if (!formData.plan_id) return null;
    const planSeleccionado = planes.find(p => p.id === parseInt(formData.plan_id));
    return planSeleccionado?.beneficiarios_limite || null;
  };

  // =========================================================
  // MANEJAR CAMBIOS EN EL FORMULARIO
  // =========================================================
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Limpio el error de ese campo cuando el usuario empieza a escribir
    if (errores[name]) {
      setErrores(prev => ({ ...prev, [name]: "" }));
    }
  };

  // =========================================================
  // VALIDAR FORMULARIO
  // =========================================================
  
  const validar = () => {
    const nuevosErrores = {};
    
    // Razon social obligatoria
    if (!formData.razon_social.trim()) {
      nuevosErrores.razon_social = "La razon social es requerida";
    }
    
    // CUIT/CUIL obligatorio y con formato valido (solo numeros, 11 digitos)
    if (!formData.cuit.trim()) {
      nuevosErrores.cuit = "El CUIT/CUIL es requerido";
    } else if (!/^\d{11}$/.test(formData.cuit)) {
      nuevosErrores.cuit = "CUIT/CUIL invalido (debe tener 11 digitos sin guiones)";
    }
    
    // Email obligatorio y con formato valido
    if (!formData.email.trim()) {
      nuevosErrores.email = "El email es requerido";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nuevosErrores.email = "Email invalido";
    }
    
    // Telefono obligatorio (solo numeros)
    if (!formData.telefono.trim()) {
      nuevosErrores.telefono = "El telefono es requerido";
    }

    // Validar que los beneficiarios no excedan el limite del plan
    const limite = getLimiteBeneficiarios();
    if (limite && formData.beneficiarios_activos) {
      const beneficiarios = parseInt(formData.beneficiarios_activos);
      if (beneficiarios > limite) {
        nuevosErrores.beneficiarios_activos = `El plan seleccionado permite maximo ${limite.toLocaleString()} beneficiarios`;
      }
    }
    
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  // =========================================================
  // ENVIAR FORMULARIO
  // =========================================================
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje({ tipo: "", texto: "" });
    
    // Si no pasa la validacion, no envio
    if (!validar()) return;
    
    try {
      setIsLoading(true);
      
      // Determino la URL y el metodo segun si es edicion o creacion
      const url = esEdicion 
        ? `${API_BASE_URL}/clientes/${id}`
        : `${API_BASE_URL}/clientes`;
      
      const method = esEdicion ? "PUT" : "POST";

      // Preparo los datos para enviar, convirtiendo beneficiarios a numero
      const datosEnviar = {
        ...formData,
        beneficiarios_activos: formData.beneficiarios_activos ? parseInt(formData.beneficiarios_activos) : 0,
      };
      
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datosEnviar),
      });
      
      const data = await response.json();
      
      if (data.ok) {
        setMensaje({ 
          tipo: "exito", 
          texto: esEdicion 
            ? "Empresa actualizada correctamente" 
            : "Empresa creada correctamente. Se enviaron las credenciales por email."
        });
        
        // Si es creacion, espero 2 segundos y vuelvo a la lista
        if (!esEdicion) {
          setTimeout(() => navigate("/admin/empresas"), 2000);
        }
      } else {
        setMensaje({ tipo: "error", texto: data.message || "Error al guardar" });
      }
    } catch (error) {
      console.error("Error:", error);
      setMensaje({ tipo: "error", texto: "Error de conexion" });
    } finally {
      setIsLoading(false);
    }
  };

  // =========================================================
  // FILTRAR PLANES POR MODALIDAD
  // Solo muestro los planes que corresponden a la modalidad seleccionada
  // =========================================================
  
  const planesFiltrados = planes.filter(
    p => p.modalidad === formData.modalidad_contratada
  );

  // =========================================================
  // RENDER
  // =========================================================

  // Mientras cargo los datos de la empresa, muestro un loading
  if (cargandoDatos) {
    return (
      <>
        <Header />
        <main className="admin-dashboard-page">
          <div className="admin-loading">Cargando datos de la empresa...</div>
        </main>
      </>
    );
  }

  // Obtengo el limite de beneficiarios del plan seleccionado para mostrarlo
  const limiteBeneficiarios = getLimiteBeneficiarios();

  return (
    <>
      <Header />

      <main className="admin-dashboard-page">
        {/* Encabezado */}
        <div className="admin-dashboard-header">
          <h1 className="admin-dashboard-title">
            {esEdicion ? "✏️ Editar Empresa" : "➕ Nueva Empresa"}
          </h1>
          <p className="admin-dashboard-subtitle">
            {esEdicion 
              ? "Modifica los datos de la empresa cliente"
              : "Registra una nueva empresa que contrata Medisoft"
            }
          </p>
        </div>

        {/* Mensaje de exito/error */}
        {mensaje.texto && (
          <div className={`admin-mensaje ${mensaje.tipo}`}>
            {mensaje.texto}
          </div>
        )}

        {/* Formulario */}
        <div className="admin-form-container">
          <form onSubmit={handleSubmit}>
            
            {/* ======================================= */}
            {/* SECCION: DATOS DE LA EMPRESA           */}
            {/* ======================================= */}
            <div className="admin-form-section">
              <h2>📋 Datos de la Empresa</h2>
              
              {/* Razon Social y Nombre Fantasia */}
              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label>Razon Social *</label>
                  <input
                    type="text"
                    name="razon_social"
                    value={formData.razon_social}
                    onChange={handleChange}
                    placeholder="Ej: OSDE S.A."
                    className={errores.razon_social ? "input-error" : ""}
                  />
                  {errores.razon_social && <span className="error-text">{errores.razon_social}</span>}
                </div>

                <div className="admin-form-group">
                  <label>Nombre Fantasia</label>
                  <input
                    type="text"
                    name="nombre_fantasia"
                    value={formData.nombre_fantasia}
                    onChange={handleChange}
                    placeholder="Ej: OSDE"
                  />
                </div>
              </div>

              {/* CUIT/CUIL y Telefono */}
              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label>CUIT/CUIL *</label>
                  <input
                    type="text"
                    name="cuit"
                    value={formData.cuit}
                    onChange={(e) => {
                      // Solo permito numeros
                      const valor = e.target.value.replace(/[^0-9]/g, "");
                      setFormData(prev => ({ ...prev, cuit: valor }));
                      if (errores.cuit) {
                        setErrores(prev => ({ ...prev, cuit: "" }));
                      }
                    }}
                    placeholder="Ej: 30123456789"
                    maxLength={11}
                    className={errores.cuit ? "input-error" : ""}
                  />
                  {errores.cuit && <span className="error-text">{errores.cuit}</span>}
                </div>

                <div className="admin-form-group">
                  <label>Telefono *</label>
                  <input
                    type="text"
                    name="telefono"
                    value={formData.telefono}
                    onChange={(e) => {
                      // Solo permito numeros
                      const valor = e.target.value.replace(/[^0-9]/g, "");
                      setFormData(prev => ({ ...prev, telefono: valor }));
                      if (errores.telefono) {
                        setErrores(prev => ({ ...prev, telefono: "" }));
                      }
                    }}
                    placeholder="Ej: 1145678900"
                    className={errores.telefono ? "input-error" : ""}
                  />
                  {errores.telefono && <span className="error-text">{errores.telefono}</span>}
                </div>
              </div>

              {/* Email */}
              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Ej: contacto@empresa.com"
                    className={errores.email ? "input-error" : ""}
                  />
                  {errores.email && <span className="error-text">{errores.email}</span>}
                  {!esEdicion && (
                    <small>Se enviaran las credenciales de acceso a este email</small>
                  )}
                </div>
              </div>

              {/* Direccion - ocupa toda la fila */}
              <div className="admin-form-row">
                <div className="admin-form-group full-width">
                  <label>Direccion</label>
                  <input
                    type="text"
                    name="direccion"
                    value={formData.direccion}
                    onChange={handleChange}
                    placeholder="Ej: Av. Corrientes 1234, Piso 5, Of. A"
                  />
                </div>
              </div>

              {/* Localidad y Provincia */}
              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label>Localidad</label>
                  <input
                    type="text"
                    name="localidad"
                    value={formData.localidad}
                    onChange={handleChange}
                    placeholder="Ej: Capital Federal"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Provincia</label>
                  <select
                    name="provincia"
                    value={formData.provincia}
                    onChange={handleChange}
                  >
                    <option value="">Seleccionar...</option>
                    <option value="Buenos Aires">Buenos Aires</option>
                    <option value="CABA">CABA</option>
                    <option value="Catamarca">Catamarca</option>
                    <option value="Chaco">Chaco</option>
                    <option value="Chubut">Chubut</option>
                    <option value="Córdoba">Córdoba</option>
                    <option value="Corrientes">Corrientes</option>
                    <option value="Entre Ríos">Entre Ríos</option>
                    <option value="Formosa">Formosa</option>
                    <option value="Jujuy">Jujuy</option>
                    <option value="La Pampa">La Pampa</option>
                    <option value="La Rioja">La Rioja</option>
                    <option value="Mendoza">Mendoza</option>
                    <option value="Misiones">Misiones</option>
                    <option value="Neuquén">Neuquén</option>
                    <option value="Río Negro">Río Negro</option>
                    <option value="Salta">Salta</option>
                    <option value="San Juan">San Juan</option>
                    <option value="San Luis">San Luis</option>
                    <option value="Santa Cruz">Santa Cruz</option>
                    <option value="Santa Fe">Santa Fe</option>
                    <option value="Santiago del Estero">Santiago del Estero</option>
                    <option value="Tierra del Fuego">Tierra del Fuego</option>
                    <option value="Tucumán">Tucumán</option>
                  </select>
                </div>
              </div>
            </div>

            {/* ======================================= */}
            {/* SECCION: PLAN Y CONTRATO               */}
            {/* ======================================= */}
            <div className="admin-form-section">
              <h2>📦 Plan y Contrato</h2>
              
              {/* Modalidad y Plan */}
              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label>Modalidad de Contratacion</label>
                  <select
                    name="modalidad_contratada"
                    value={formData.modalidad_contratada}
                    onChange={handleChange}
                  >
                    <option value="saas">SaaS (Suscripcion mensual)</option>
                    <option value="licencia">Licencia Perpetua</option>
                  </select>
                </div>

                <div className="admin-form-group">
                  <label>Plan</label>
                  <select
                    name="plan_id"
                    value={formData.plan_id}
                    onChange={handleChange}
                  >
                    <option value="">Sin plan asignado</option>
                    {planesFiltrados.map(plan => (
                      <option key={plan.id} value={plan.id}>
                        {plan.nombre} - {plan.paquete} (hasta {plan.beneficiarios_limite ? plan.beneficiarios_limite.toLocaleString() : "sin limite"} benef.)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Beneficiarios y Fecha de Contrato */}
              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label>Beneficiarios Activos</label>
                  <input
                    type="text"
                    name="beneficiarios_activos"
                    value={formData.beneficiarios_activos}
                    onChange={(e) => {
                      // Solo permito numeros
                      const valor = e.target.value.replace(/[^0-9]/g, "");
                      setFormData(prev => ({ ...prev, beneficiarios_activos: valor }));
                      if (errores.beneficiarios_activos) {
                        setErrores(prev => ({ ...prev, beneficiarios_activos: "" }));
                      }
                    }}
                    placeholder="Ej: 50000"
                    className={errores.beneficiarios_activos ? "input-error" : ""}
                  />
                  {errores.beneficiarios_activos && <span className="error-text">{errores.beneficiarios_activos}</span>}
                  {limiteBeneficiarios && (
                    <small>
                      Limite del plan: {limiteBeneficiarios.toLocaleString()} beneficiarios
                    </small>
                  )}
                </div>

                <div className="admin-form-group">
                  <label>Fecha de Contrato</label>
                  <input
                    type="date"
                    name="fecha_contrato"
                    value={formData.fecha_contrato}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Botones de accion */}
            <div className="admin-form-buttons">
              <button 
                type="button" 
                className="admin-btn-secondary"
                onClick={() => navigate("/admin/empresas")}
              >
                Cancelar
              </button>
              <button 
                type="submit" 
                className="admin-btn-primary"
                disabled={isLoading}
              >
                {isLoading ? "Guardando..." : (esEdicion ? "Guardar Cambios" : "Crear Empresa")}
              </button>
            </div>
          </form>
        </div>

        {/* Boton volver al listado */}
        <div className="admin-back-section">
          <button 
            className="admin-btn-secondary"
            onClick={() => navigate("/admin/empresas")}
          >
            ← Volver a Empresas
          </button>
        </div>
      </main>

      {/* ======================================= */}
      {/* ESTILOS DEL FORMULARIO                 */}
      {/* ======================================= */}
      <style>{`
        .admin-form-container {
          max-width: 900px;
          margin: 0 auto;
          background: #fff;
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 4px 16px rgba(0, 118, 106, 0.08);
        }

        .admin-form-section {
          margin-bottom: 30px;
          padding-bottom: 30px;
          border-bottom: 1px solid #e2e8f0;
        }

        .admin-form-section:last-of-type {
          border-bottom: none;
          margin-bottom: 20px;
        }

        .admin-form-section h2 {
          color: #005f5a;
          font-size: 1.2rem;
          margin: 0 0 20px;
        }

        .admin-form-row {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 16px;
        }

        .admin-form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .admin-form-group.full-width {
          grid-column: 1 / -1;
        }

        .admin-form-group label {
          font-weight: 600;
          color: #005f5a;
          font-size: 0.9rem;
        }

        .admin-form-group input,
        .admin-form-group select {
          padding: 12px;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          font-size: 0.95rem;
          transition: border-color 0.2s ease;
        }

        .admin-form-group input:focus,
        .admin-form-group select:focus {
          outline: none;
          border-color: #008f7a;
          box-shadow: 0 0 0 3px rgba(0, 143, 122, 0.1);
        }

        .admin-form-group input.input-error {
          border-color: #dc2626;
        }

        .admin-form-group small {
          color: #64748b;
          font-size: 0.8rem;
        }

        .error-text {
          color: #dc2626;
          font-size: 0.8rem;
        }

        .admin-form-buttons {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 20px;
        }

        .admin-mensaje {
          max-width: 900px;
          margin: 0 auto 20px;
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

        @media (max-width: 768px) {
          .admin-form-container {
            padding: 20px;
          }

          .admin-form-row {
            grid-template-columns: 1fr;
          }

          .admin-form-buttons {
            flex-direction: column;
          }

          .admin-form-buttons button {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
}