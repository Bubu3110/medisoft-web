// ===========================================================
// ARCHIVO: ClientePagos.jsx
// -----------------------------------------------------------
// Página donde el cliente ve el historial de sus pagos.
// Usa la misma API que la app móvil (pagos_listar.php)
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import { useAuth } from "../../context/AuthContext";
import "../../styles/clientePagos.css";

// URL base de la API
const API_BASE_URL = "https://medisoft.com.ar/medisoft_api/api/medisoft_api";

export default function ClientePagos() {
  const navigate = useNavigate();
  const { user, cliente, token } = useAuth();

  // Acá guardo los pagos que traigo de la API
  const [pagos, setPagos] = useState([]);

  // Estado de carga
  const [isLoading, setIsLoading] = useState(true);

  // Mensaje de error
  const [error, setError] = useState("");

  // ===========================================================
  // Cargo los pagos cuando se monta el componente
  // ===========================================================
  useEffect(() => {
    cargarPagos();
  }, []);

  // ===========================================================
  // Función para cargar pagos desde la API
  // ===========================================================
  const cargarPagos = async () => {
    try {
      setIsLoading(true);
      setError("");

      // Uso el ID del cliente (puede venir de cliente o de user)
      const clienteId = cliente?.id || user?.id;

      console.log("Cargando pagos para cliente_id:", clienteId);

      if (!clienteId) {
        setError("No se pudo obtener el ID del cliente");
        setIsLoading(false);
        return;
      }

      // Llamo al endpoint de pagos (pagos_listar.php)
      const response = await fetch(
        `${API_BASE_URL}/pagos_listar.php?cliente_id=${clienteId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      console.log("Respuesta de pagos:", data);

      if (data.ok || data.success) {
        setPagos(data.data || data.pagos || []);
      } else {
        setError(data.message || "Error al cargar los pagos");
      }
    } catch (err) {
      console.error("Error cargando pagos:", err);
      setError("Error de conexión. Intentá de nuevo más tarde.");
    } finally {
      setIsLoading(false);
    }
  };

  // ===========================================================
  // Función para formatear fecha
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
  // Función para formatear monto en pesos argentinos
  // ===========================================================
  const formatearMonto = (monto) => {
    if (!monto && monto !== 0) return "-";
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
    }).format(monto);
  };

  // ===========================================================
  // Función para obtener el ícono del método de pago
  // ===========================================================
  const getMetodoIcon = (metodo) => {
    switch (metodo?.toLowerCase()) {
      case "transferencia":
        return "🏦";
      case "tarjeta":
        return "💳";
      case "efectivo":
        return "💵";
      case "mercadopago":
        return "📱";
      case "debito":
        return "💳";
      case "credito":
        return "💳";
      default:
        return "💰";
    }
  };

  // ===========================================================
  // Función para obtener clase CSS según estado del pago
  // ===========================================================
  const getEstadoClass = (estado) => {
    switch (estado?.toLowerCase()) {
      case "aprobado":
        return "estado-aprobado";
      case "pendiente":
        return "estado-pendiente";
      case "rechazado":
        return "estado-rechazado";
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
  // RENDER
  // ===========================================================
  return (
    <>
      <Header />

      <main className="cliente-pagos-page">
        {/* Encabezado */}
        <div className="cliente-pagos-header">
          <button className="btn-volver" onClick={volverAlDashboard}>
            ← Volver
          </button>
          <div className="cliente-pagos-title-wrap">
            <h1 className="cliente-pagos-title">💳 Historial de Pagos</h1>
            <p className="cliente-pagos-subtitle">
              Revisá todos los pagos que realizaste.
            </p>
          </div>
        </div>

        {/* Contenido */}
        <div className="cliente-pagos-content">
          {/* Estado de carga */}
          {isLoading && (
            <div className="cliente-pagos-loading">
              <div className="spinner"></div>
              <p>Cargando pagos...</p>
            </div>
          )}

          {/* Error */}
          {error && !isLoading && (
            <div className="cliente-pagos-error">
              <p>⚠️ {error}</p>
              <button onClick={cargarPagos} className="btn-reintentar">
                Reintentar
              </button>
            </div>
          )}

          {/* Lista vacía */}
          {!isLoading && !error && pagos.length === 0 && (
            <div className="cliente-pagos-empty">
              <p>📭 No hay pagos registrados todavía</p>
            </div>
          )}

          {/* Lista de pagos */}
          {!isLoading && !error && pagos.length > 0 && (
            <div className="cliente-pagos-lista">
              {pagos.map((pago) => (
                <div key={pago.id} className="pago-card">
                  <div className="pago-icon">
                    {getMetodoIcon(pago.metodo_pago)}
                  </div>
                  <div className="pago-info">
                    <span className="pago-fecha">
                      {formatearFecha(pago.fecha_pago)}
                    </span>
                    <span className="pago-metodo">
                      {pago.metodo_pago || "Pago"}
                    </span>
                    {pago.factura_numero && (
                      <span className="pago-factura">
                        Factura #{pago.factura_numero}
                      </span>
                    )}
                    {pago.estado && (
                      <span className={`pago-estado ${getEstadoClass(pago.estado)}`}>
                        {pago.estado}
                      </span>
                    )}
                  </div>
                  <div className="pago-monto">
                    {formatearMonto(pago.monto_pagado || pago.monto)}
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