// ===========================================================
// ARCHIVO: ClienteFacturas.jsx
// -----------------------------------------------------------
// Pagina donde el cliente ve todas sus facturas.
// Funcionalidades:
//  - Lista de facturas con filtros (todas, pendientes, pagadas, vencidas)
//  - Descargar factura en PDF
//  - Pagar factura pendiente
//
// Usa la misma API que la app movil (facturas.php)
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import { useAuth } from "../../context/AuthContext";
import "../../styles/clienteFacturas.css";

// URL base de la API (la misma que usa la app Android)
const API_BASE_URL = "https://medisoft.com.ar/medisoft_api/api/medisoft_api";

export default function ClienteFacturas() {
  const navigate = useNavigate();
  const { user, cliente, token } = useAuth();

  // Aca guardo las facturas que traigo de la API
  const [facturas, setFacturas] = useState([]);

  // Filtro activo (todas, pendiente, pagada, vencida, adeudada)
  const [filtroActivo, setFiltroActivo] = useState("todas");

  // Estado de carga
  const [isLoading, setIsLoading] = useState(true);

  // Mensaje de error
  const [error, setError] = useState("");

  // ===========================================================
  // Cargo las facturas cuando el cliente este disponible
  // ===========================================================
  useEffect(() => {
    // Espero a que el cliente este cargado desde el localStorage
    const clienteId = obtenerClienteId();
    
    if (clienteId) {
      cargarFacturas(clienteId);
    } else {
      // Si no hay cliente, espero un poco y reintento
      // (puede estar cargando del localStorage)
      const timeout = setTimeout(() => {
        const id = obtenerClienteId();
        if (id) {
          cargarFacturas(id);
        } else {
          setIsLoading(false);
          setError("No se pudo obtener el ID del cliente. Por favor, volve a iniciar sesion.");
        }
      }, 500);
      
      return () => clearTimeout(timeout);
    }
  }, [cliente, user]);

  // ===========================================================
  // Funcion para obtener el ID del cliente de varias fuentes
  // ===========================================================
  const obtenerClienteId = () => {
    // Primero intento desde el contexto
    if (cliente?.id) return cliente.id;
    if (user?.id) return user.id;
    if (user?.cliente_id) return user.cliente_id;
    
    // Si no esta en el contexto, intento desde localStorage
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
        if (parsed?.cliente_id) return parsed.cliente_id;
      }
    } catch (e) {
      console.error("Error leyendo localStorage:", e);
    }
    
    return null;
  };

  // ===========================================================
  // Funcion para cargar facturas desde la API
  // ===========================================================
  const cargarFacturas = async (clienteId) => {
    try {
      setIsLoading(true);
      setError("");

      console.log("Cargando facturas para cliente_id:", clienteId);

      // Llamo al endpoint de facturas (mismo que usa la app movil)
      const response = await fetch(
        `${API_BASE_URL}/facturas.php?cliente_id=${clienteId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: token ? `Bearer ${token}` : "",
          },
        }
      );

      const data = await response.json();

      console.log("Respuesta de facturas:", data);

      if (data.ok || data.success) {
        setFacturas(data.data || data.facturas || []);
      } else {
        setError(data.message || "Error al cargar las facturas");
      }
    } catch (err) {
      console.error("Error cargando facturas:", err);
      setError("Error de conexion. Intenta de nuevo mas tarde.");
    } finally {
      setIsLoading(false);
    }
  };

  // ===========================================================
  // Funcion para filtrar facturas segun el estado
  // ===========================================================
  const facturasFiltradas = () => {
    if (filtroActivo === "todas") {
      return facturas;
    }
    return facturas.filter(
      (f) => f.estado?.toLowerCase() === filtroActivo.toLowerCase()
    );
  };

  // ===========================================================
  // Funcion para descargar factura en PDF
  // ===========================================================
  const descargarPDF = async (factura) => {
    try {
      // Si la factura ya tiene URL de PDF, la abro directamente
      if (factura.pdf_url) {
        window.open(factura.pdf_url, "_blank");
        return;
      }

      // Si no, llamo al endpoint que genera el PDF
      const response = await fetch(
        `${API_BASE_URL}/factura_pdf.php?factura_id=${factura.id}`,
        {
          method: "GET",
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        }
      );

      if (response.ok) {
        // Creo un blob con el PDF y lo descargo
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `Factura_${factura.numero || factura.id}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      } else {
        alert("No se pudo descargar la factura. Intenta de nuevo.");
      }
    } catch (err) {
      console.error("Error descargando PDF:", err);
      alert("Error al descargar el PDF");
    }
  };

  // ===========================================================
  // Funcion para formatear fecha
  // ===========================================================
  const formatearFecha = (fechaStr) => {
    if (!fechaStr) return "-";
    const fecha = new Date(fechaStr);
    return fecha.toLocaleDateString("es-AR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  // ===========================================================
  // Funcion para formatear monto en pesos argentinos
  // ===========================================================
  const formatearMonto = (monto) => {
    if (!monto && monto !== 0) return "-";
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
    }).format(monto);
  };

  // ===========================================================
  // Funcion para obtener la clase CSS segun el estado
  // ===========================================================
  const getEstadoClass = (estado) => {
    switch (estado?.toLowerCase()) {
      case "pagada":
        return "estado-pagada";
      case "pendiente":
        return "estado-pendiente";
      case "vencida":
        return "estado-vencida";
      case "adeudada":
        return "estado-adeudada";
      default:
        return "estado-default";
    }
  };

  // ===========================================================
  // Volver al dashboard
  // ===========================================================
  const volverAlDashboard = () => {
    navigate("/cliente");
  };

  // ===========================================================
  // Ir a pagar factura
  // ===========================================================
  const irAPagar = (facturaId) => {
    navigate(`/cliente/pagar/${facturaId}`);
  };

  // ===========================================================
  // RENDER
  // ===========================================================
  return (
    <>
      <Header />

      <main className="cliente-facturas-page">
        {/* Encabezado de la pagina */}
        <div className="cliente-facturas-header">
          <button className="btn-volver" onClick={volverAlDashboard}>
            ← Volver
          </button>
          <div className="cliente-facturas-title-wrap">
            <h1 className="cliente-facturas-title">📄 Mis Facturas</h1>
            <p className="cliente-facturas-subtitle">
              Consulta tus facturas, descargalas en PDF o realiza el pago.
            </p>
          </div>
        </div>

        {/* Filtros */}
        <div className="cliente-facturas-filtros">
          <button
            className={`filtro-btn ${filtroActivo === "todas" ? "activo" : ""}`}
            onClick={() => setFiltroActivo("todas")}
          >
            Todas
          </button>
          <button
            className={`filtro-btn ${filtroActivo === "pendiente" ? "activo" : ""}`}
            onClick={() => setFiltroActivo("pendiente")}
          >
            Pendientes
          </button>
          <button
            className={`filtro-btn ${filtroActivo === "adeudada" ? "activo" : ""}`}
            onClick={() => setFiltroActivo("adeudada")}
          >
            Adeudadas
          </button>
          <button
            className={`filtro-btn ${filtroActivo === "pagada" ? "activo" : ""}`}
            onClick={() => setFiltroActivo("pagada")}
          >
            Pagadas
          </button>
          <button
            className={`filtro-btn ${filtroActivo === "vencida" ? "activo" : ""}`}
            onClick={() => setFiltroActivo("vencida")}
          >
            Vencidas
          </button>
        </div>

        {/* Contenido principal */}
        <div className="cliente-facturas-content">
          {/* Estado de carga */}
          {isLoading && (
            <div className="cliente-facturas-loading">
              <div className="spinner"></div>
              <p>Cargando facturas...</p>
            </div>
          )}

          {/* Error */}
          {error && !isLoading && (
            <div className="cliente-facturas-error">
              <p>⚠️ {error}</p>
              <button onClick={() => {
                const id = obtenerClienteId();
                if (id) cargarFacturas(id);
              }} className="btn-reintentar">
                Reintentar
              </button>
            </div>
          )}

          {/* Lista vacia */}
          {!isLoading && !error && facturasFiltradas().length === 0 && (
            <div className="cliente-facturas-empty">
              <p>📭 No hay facturas para mostrar</p>
            </div>
          )}

          {/* Lista de facturas */}
          {!isLoading && !error && facturasFiltradas().length > 0 && (
            <div className="cliente-facturas-lista">
              {facturasFiltradas().map((factura) => (
                <div key={factura.id} className="factura-card">
                  {/* Encabezado de la factura */}
                  <div className="factura-card-header">
                    <div className="factura-info">
                      <span className="factura-numero">
                        Factura #{factura.numero || factura.id}
                      </span>
                      <span className={`factura-estado ${getEstadoClass(factura.estado)}`}>
                        {factura.estado || "Sin estado"}
                      </span>
                    </div>
                    <span className="factura-monto">
                      {formatearMonto(factura.monto || factura.total)}
                    </span>
                  </div>

                  {/* Detalles */}
                  <div className="factura-card-body">
                    <div className="factura-detalle">
                      <span className="factura-label">Fecha emision:</span>
                      <span className="factura-valor">
                        {formatearFecha(factura.fecha_emision || factura.fecha)}
                      </span>
                    </div>
                    <div className="factura-detalle">
                      <span className="factura-label">Vencimiento:</span>
                      <span className="factura-valor">
                        {formatearFecha(factura.fecha_vencimiento || factura.vencimiento)}
                      </span>
                    </div>
                    {factura.descripcion && (
                      <div className="factura-detalle">
                        <span className="factura-label">Descripcion:</span>
                        <span className="factura-valor">{factura.descripcion}</span>
                      </div>
                    )}
                  </div>

                  {/* Acciones */}
                  <div className="factura-card-actions">
                    <button
                      className="btn-factura btn-descargar"
                      onClick={() => descargarPDF(factura)}
                    >
                      📥 Descargar PDF
                    </button>
                    {factura.estado?.toLowerCase() !== "pagada" && (
                      <button
                        className="btn-factura btn-pagar"
                        onClick={() => irAPagar(factura.id)}
                      >
                        💳 Pagar
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}