// ===========================================================
// ARCHIVO: ClienteIncidentes.jsx
// -----------------------------------------------------------
// Pagina donde el cliente ve y crea incidentes de soporte.
// Funcionalidades:
//  - Lista de incidentes del cliente
//  - Crear nuevo incidente con adjunto (imagen o PDF)
//  - Ver estado de incidentes
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import { useAuth } from "../../context/AuthContext";
import "../../styles/clienteIncidentes.css";

// URL base de la API
const API_BASE_URL = "https://medisoft.com.ar/medisoft_api/api/medisoft_api";

export default function ClienteIncidentes() {
  const navigate = useNavigate();
  const { user, cliente, token } = useAuth();
  const fileInputRef = useRef(null);

  // Estados
  const [incidentes, setIncidentes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [mensaje, setMensaje] = useState({ tipo: "", texto: "" });

  // Formulario nuevo incidente
  const [formData, setFormData] = useState({
    titulo: "",
    descripcion: "",
    motivo: "consulta",
  });
  const [archivoAdjunto, setArchivoAdjunto] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  // Motivos disponibles
  const motivos = [
    { value: "consulta", label: "Consulta general" },
    { value: "error_tecnico", label: "Error técnico" },
    { value: "facturacion", label: "Facturación" },
    { value: "soporte", label: "Soporte técnico" },
    { value: "otro", label: "Otro" },
  ];

  useEffect(() => {
    cargarIncidentes();
  }, [cliente, user]);

  // ===========================================================
  // Obtener ID del cliente
  // ===========================================================
  const obtenerClienteId = () => {
    if (cliente?.id) return cliente.id;
    if (user?.id) return user.id;
    if (user?.cliente_id) return user.cliente_id;
    
    try {
      const storedCliente = localStorage.getItem("ms_cliente");
      if (storedCliente) {
        const parsed = JSON.parse(storedCliente);
        if (parsed?.id) return parsed.id;
      }
      
      const storedUser = localStorage.getItem("ms_user");
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        if (parsed?.id) return parsed.id;
      }
    } catch (e) {
      console.error("Error leyendo localStorage:", e);
    }
    
    return null;
  };

  // ===========================================================
  // Cargar incidentes
  // ===========================================================
  const cargarIncidentes = async () => {
    try {
      setIsLoading(true);
      setError("");

      const clienteId = obtenerClienteId();

      if (!clienteId) {
        setTimeout(() => {
          const id = obtenerClienteId();
          if (id) {
            cargarIncidentes();
          } else {
            setIsLoading(false);
            setError("No se pudo obtener el ID del cliente.");
          }
        }, 500);
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/listar_incidentes.php?cliente_id=${clienteId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      console.log("Respuesta de incidentes:", data);

      if (data.ok || data.success) {
        setIncidentes(data.data || data.incidentes || []);
      } else {
        setError(data.message || "Error al cargar los incidentes");
      }
    } catch (err) {
      console.error("Error cargando incidentes:", err);
      setError("Error de conexion. Intenta de nuevo mas tarde.");
    } finally {
      setIsLoading(false);
    }
  };

  // ===========================================================
  // Crear incidente
  // ===========================================================
  const crearIncidente = async (e) => {
    e.preventDefault();

    if (!formData.titulo.trim()) {
      setMensaje({ tipo: "error", texto: "El titulo es obligatorio" });
      return;
    }

    if (!formData.descripcion.trim()) {
      setMensaje({ tipo: "error", texto: "La descripcion es obligatoria" });
      return;
    }

    const clienteId = obtenerClienteId();

    if (!clienteId) {
      setMensaje({ tipo: "error", texto: "No se pudo identificar al cliente" });
      return;
    }

    try {
      setEnviando(true);

      // Usar FormData para enviar archivo
      const formDataToSend = new FormData();
      formDataToSend.append("cliente_id", clienteId);
      formDataToSend.append("titulo", formData.titulo);
      formDataToSend.append("descripcion", formData.descripcion);
      formDataToSend.append("motivo", formData.motivo);
      formDataToSend.append("tipo", "soporte");

      if (archivoAdjunto) {
        formDataToSend.append("adjunto", archivoAdjunto);
      }

      const response = await fetch(`${API_BASE_URL}/registrar_incidente.php`, {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();

      if (data.ok || data.success) {
        setMensaje({ tipo: "exito", texto: "Incidente creado correctamente" });
        setShowModal(false);
        setFormData({ titulo: "", descripcion: "", motivo: "consulta" });
        setArchivoAdjunto(null);
        setPreviewUrl(null);
        cargarIncidentes();
        setTimeout(() => setMensaje({ tipo: "", texto: "" }), 4000);
      } else {
        setMensaje({ tipo: "error", texto: data.message || "Error al crear el incidente" });
      }
    } catch (err) {
      console.error("Error creando incidente:", err);
      setMensaje({ tipo: "error", texto: "Error de conexion. Intenta de nuevo." });
    } finally {
      setEnviando(false);
    }
  };

  // ===========================================================
  // Manejar seleccion de archivo
  // ===========================================================
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    
    if (!file) {
      setArchivoAdjunto(null);
      setPreviewUrl(null);
      return;
    }

    // Validar tipo
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      setMensaje({ tipo: "error", texto: "Solo se permiten imagenes (JPG, PNG, GIF, WEBP) y PDF" });
      return;
    }

    // Validar tamanio (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setMensaje({ tipo: "error", texto: "El archivo es muy grande. Maximo 5MB." });
      return;
    }

    setArchivoAdjunto(file);

    // Preview para imagenes
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setPreviewUrl(null);
    }
  };

  // ===========================================================
  // Quitar archivo adjunto
  // ===========================================================
  const quitarAdjunto = () => {
    setArchivoAdjunto(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // ===========================================================
  // Formatear fecha
  // ===========================================================
  const formatearFecha = (fechaStr) => {
    if (!fechaStr) return "-";
    const fecha = new Date(fechaStr);
    return fecha.toLocaleDateString("es-AR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // ===========================================================
  // Obtener clase CSS segun estado
  // ===========================================================
  const getEstadoClass = (estado) => {
    switch (estado?.toLowerCase()) {
      case "abierto":
        return "estado-abierto";
      case "en_proceso":
      case "en proceso":
        return "estado-proceso";
      case "cerrado":
        return "estado-cerrado";
      default:
        return "estado-default";
    }
  };

  // ===========================================================
  // Render
  // ===========================================================
  return (
    <>
      <Header />

      <main className="cliente-incidentes-page">
        {/* Encabezado */}
        <div className="cliente-incidentes-header">
          <button className="btn-volver" onClick={() => navigate("/cliente")}>
            ← Volver
          </button>
          <div className="cliente-incidentes-title-wrap">
            <h1 className="cliente-incidentes-title">⚠️ Mis Incidentes</h1>
            <p className="cliente-incidentes-subtitle">
              Carga un nuevo incidente o revisa el estado de los existentes.
            </p>
          </div>
          <button className="btn-nuevo-incidente" onClick={() => setShowModal(true)}>
            + Nuevo Incidente
          </button>
        </div>

        {/* Mensaje */}
        {mensaje.texto && (
          <div className={`incidente-mensaje ${mensaje.tipo}`}>
            {mensaje.texto}
          </div>
        )}

        {/* Contenido */}
        <div className="cliente-incidentes-content">
          {isLoading && (
            <div className="cliente-incidentes-loading">
              <div className="spinner"></div>
              <p>Cargando incidentes...</p>
            </div>
          )}

          {error && !isLoading && (
            <div className="cliente-incidentes-error">
              <p>⚠️ {error}</p>
              <button onClick={cargarIncidentes} className="btn-reintentar">
                Reintentar
              </button>
            </div>
          )}

          {!isLoading && !error && incidentes.length === 0 && (
            <div className="cliente-incidentes-empty">
              <p>📭 No tienes incidentes registrados</p>
              <button className="btn-nuevo" onClick={() => setShowModal(true)}>
                Crear mi primer incidente
              </button>
            </div>
          )}

          {!isLoading && !error && incidentes.length > 0 && (
            <div className="cliente-incidentes-lista">
              {incidentes.map((inc) => (
                <div key={inc.id} className="incidente-card">
                  <div className="incidente-card-header">
                    <span className="incidente-titulo">{inc.titulo}</span>
                    <span className={`incidente-estado ${getEstadoClass(inc.estado)}`}>
                      {inc.estado?.replace("_", " ") || "Sin estado"}
                    </span>
                  </div>
                  <div className="incidente-card-body">
                    <p className="incidente-descripcion">{inc.descripcion}</p>
                    <div className="incidente-meta">
                      <span className="incidente-motivo">📋 {inc.motivo}</span>
                      <span className="incidente-fecha">🕐 {formatearFecha(inc.fecha_creacion)}</span>
                    </div>
                    {inc.adjunto_url && (
                      <div className="incidente-adjunto">
                        <a href={inc.adjunto_url} target="_blank" rel="noopener noreferrer">
                          📎 Ver adjunto
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Modal Nuevo Incidente */}
      {showModal && (
        <div className="modal-overlay" onClick={() => !enviando && setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Nuevo Incidente</h2>

            <form onSubmit={crearIncidente}>
              <div className="form-group">
                <label>Título *</label>
                <input
                  type="text"
                  value={formData.titulo}
                  onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                  placeholder="Describe brevemente el problema"
                  disabled={enviando}
                />
              </div>

              <div className="form-group">
                <label>Descripción *</label>
                <textarea
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  placeholder="Explica el problema en detalle..."
                  rows={4}
                  disabled={enviando}
                />
              </div>

              <div className="form-group">
                <label>Motivo</label>
                <select
                  value={formData.motivo}
                  onChange={(e) => setFormData({ ...formData, motivo: e.target.value })}
                  disabled={enviando}
                >
                  {motivos.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Campo de archivo adjunto */}
              <div className="form-group">
                <label>Adjuntar archivo (opcional)</label>
                <div className="adjunto-container">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*,.pdf"
                    disabled={enviando}
                    style={{ display: archivoAdjunto ? 'none' : 'block' }}
                  />
                  
                  {archivoAdjunto && (
                    <div className="adjunto-preview">
                      {previewUrl ? (
                        <img src={previewUrl} alt="Preview" className="preview-image" />
                      ) : (
                        <div className="pdf-icon">📄 {archivoAdjunto.name}</div>
                      )}
                      <button 
                        type="button" 
                        className="btn-quitar-adjunto"
                        onClick={quitarAdjunto}
                        disabled={enviando}
                      >
                        ✕ Quitar
                      </button>
                    </div>
                  )}
                </div>
                <small className="form-help">Formatos: JPG, PNG, GIF, WEBP, PDF. Max 5MB.</small>
              </div>

              <div className="modal-buttons">
                <button
                  type="button"
                  className="btn-cancelar"
                  onClick={() => setShowModal(false)}
                  disabled={enviando}
                >
                  Cancelar
                </button>
                <button type="submit" className="btn-enviar" disabled={enviando}>
                  {enviando ? "Enviando..." : "Enviar Incidente"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Estilos adicionales */}
      <style>{`
        .cliente-incidentes-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 15px;
          padding: 20px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .btn-nuevo-incidente {
          background: linear-gradient(135deg, #005f5a 0%, #00847c 100%);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 95, 90, 0.3);
        }
        .btn-nuevo-incidente:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 95, 90, 0.4);
        }
        .incidente-mensaje {
          max-width: 1200px;
          margin: 0 20px 20px;
          padding: 16px 20px;
          border-radius: 12px;
          font-weight: 500;
        }
        .incidente-mensaje.exito {
          background: #d1fae5;
          color: #065f46;
          border: 1px solid #10b981;
        }
        .incidente-mensaje.error {
          background: #fee2e2;
          color: #991b1b;
          border: 1px solid #f87171;
        }
        .adjunto-container {
          margin-top: 8px;
        }
        .adjunto-preview {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 10px;
          background: #f8fafc;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }
        .preview-image {
          max-width: 100px;
          max-height: 100px;
          border-radius: 8px;
          object-fit: cover;
        }
        .pdf-icon {
          padding: 10px 15px;
          background: #fff;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }
        .btn-quitar-adjunto {
          padding: 8px 15px;
          background: #fee2e2;
          color: #991b1b;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
        }
        .btn-quitar-adjunto:hover {
          background: #fecaca;
        }
        .form-help {
          color: #64748b;
          font-size: 12px;
          margin-top: 5px;
          display: block;
        }
        .incidente-adjunto {
          margin-top: 10px;
        }
        .incidente-adjunto a {
          color: #005f5a;
          text-decoration: none;
          font-weight: 500;
        }
        .incidente-adjunto a:hover {
          text-decoration: underline;
        }
      `}</style>
    </>
  );
}