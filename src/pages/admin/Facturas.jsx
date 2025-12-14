// ===========================================================
// ARCHIVO: Facturas.jsx
// 
// Gestion de facturacion de Medisoft - Conectado a API real
// 
// Funcionalidades:
//   - Listar facturas con filtros por estado
//   - Crear nueva factura con tipo de cambio USD/ARS
//   - Registrar pagos
//   - Calculo automatico de IVA y total en pesos
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import "../../styles/adminDashboard.css";

const API_BASE_URL = "https://medisoft.com.ar/medisoft_api_web/medisoft_api_web/public/api";

export default function Facturas() {
  const navigate = useNavigate();
  const [facturas, setFacturas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filtroEstado, setFiltroEstado] = useState("todas");
  const [showModal, setShowModal] = useState(false);
  const [showPagoModal, setShowPagoModal] = useState(false);
  const [facturaSeleccionada, setFacturaSeleccionada] = useState(null);
  
  // Mensaje de exito/error que se muestra en pantalla
  const [mensaje, setMensaje] = useState({ tipo: "", texto: "" });
  
  // Form nueva factura - agregue tipo_cambio
  const [nuevaFactura, setNuevaFactura] = useState({
    cliente_id: "",
    periodo: "",
    subtotal: "",
    tipo_cambio: "",
    vencimiento: "",
    tipo_comprobante: "A",
  });

  // Form nuevo pago
  const [nuevoPago, setNuevoPago] = useState({
    monto_pagado: "",
    metodo_pago: "transferencia",
    fecha_pago: new Date().toISOString().split("T")[0],
    referencia_externa: "",
  });

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      setIsLoading(true);
      
      // Cargar facturas
      const resFacturas = await fetch(`${API_BASE_URL}/facturas`);
      const dataFacturas = await resFacturas.json();
      
      // Cargar clientes para el formulario
      const resClientes = await fetch(`${API_BASE_URL}/clientes`);
      const dataClientes = await resClientes.json();

      if (dataFacturas.ok) {
        setFacturas(dataFacturas.data || []);
      }
      if (dataClientes.ok) {
        setClientes(dataClientes.data || []);
      }
    } catch (error) {
      console.error("Error cargando datos:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const facturasFiltradas = filtroEstado === "todas" 
    ? facturas 
    : facturas.filter(f => f.estado === filtroEstado);

  const getEstadoClass = (estado) => {
    switch (estado) {
      case "pagada": return "estado-pagada";
      case "pendiente": return "estado-pendiente";
      case "vencida": return "estado-vencida";
      case "anulada": return "estado-anulada";
      default: return "";
    }
  };

  // Formato en dolares
  const formatMontoUSD = (monto) => {
    return new Intl.NumberFormat('es-AR', { 
      style: 'currency', 
      currency: 'USD' 
    }).format(monto || 0);
  };

  // Formato en pesos argentinos
  const formatMontoARS = (monto) => {
    return new Intl.NumberFormat('es-AR', { 
      style: 'currency', 
      currency: 'ARS' 
    }).format(monto || 0);
  };

  const formatFecha = (fecha) => {
    if (!fecha) return "-";
    return new Date(fecha).toLocaleDateString('es-AR');
  };

  // Calculos para el formulario de factura
  const calcularTotales = () => {
    const subtotal = parseFloat(nuevaFactura.subtotal) || 0;
    const tipoCambio = parseFloat(nuevaFactura.tipo_cambio) || 0;
    const iva = subtotal * 0.21;
    const totalUSD = subtotal + iva;
    const totalARS = totalUSD * tipoCambio;
    
    return { subtotal, iva, totalUSD, totalARS, tipoCambio };
  };

  // Crear nueva factura
  const handleCrearFactura = async (e) => {
    e.preventDefault();
    
    try {
      const res = await fetch(`${API_BASE_URL}/facturas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevaFactura),
      });
      
      const data = await res.json();
      
      if (data.ok) {
        // Mostrar mensaje en pantalla, no en alert
        const { totalUSD, totalARS, tipoCambio } = calcularTotales();
        let textoMensaje = `Factura ${data.data.numero} creada correctamente. Total: ${formatMontoUSD(data.data.total)}`;
        if (tipoCambio > 0) {
          textoMensaje += ` (${formatMontoARS(totalARS)} al TC $${tipoCambio})`;
        }
        
        setMensaje({ tipo: "exito", texto: textoMensaje });
        setShowModal(false);
        setNuevaFactura({
          cliente_id: "",
          periodo: "",
          subtotal: "",
          tipo_cambio: "",
          vencimiento: "",
          tipo_comprobante: "A",
        });
        cargarDatos();
        
        // Limpiar mensaje despues de 5 segundos
        setTimeout(() => setMensaje({ tipo: "", texto: "" }), 5000);
      } else {
        setMensaje({ tipo: "error", texto: data.message || "No se pudo crear la factura" });
      }
    } catch (error) {
      setMensaje({ tipo: "error", texto: "Error de conexion" });
    }
  };

  // Registrar pago
  const handleRegistrarPago = async (e) => {
    e.preventDefault();
    
    if (!facturaSeleccionada) return;

    try {
      const res = await fetch(`${API_BASE_URL}/pagos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          factura_id: facturaSeleccionada.id,
          ...nuevoPago,
        }),
      });
      
      const data = await res.json();
      
      if (data.ok) {
        let textoMensaje = "Pago registrado correctamente";
        if (data.data.mora_aplicada > 0) {
          textoMensaje += ` (Se aplico mora del 10%: ${formatMontoUSD(data.data.mora_aplicada)})`;
        }
        
        setMensaje({ tipo: "exito", texto: textoMensaje });
        setShowPagoModal(false);
        setFacturaSeleccionada(null);
        setNuevoPago({
          monto_pagado: "",
          metodo_pago: "transferencia",
          fecha_pago: new Date().toISOString().split("T")[0],
          referencia_externa: "",
        });
        cargarDatos();
        
        // Limpiar mensaje despues de 5 segundos
        setTimeout(() => setMensaje({ tipo: "", texto: "" }), 5000);
      } else {
        setMensaje({ tipo: "error", texto: data.message || "No se pudo registrar el pago" });
      }
    } catch (error) {
      setMensaje({ tipo: "error", texto: "Error de conexion" });
    }
  };

  // Abrir modal de pago
  const abrirModalPago = (factura) => {
    setFacturaSeleccionada(factura);
    setNuevoPago({
      ...nuevoPago,
      monto_pagado: factura.total,
    });
    setShowPagoModal(true);
  };

  // Obtengo los totales calculados
  const totalesCalculados = calcularTotales();

  return (
    <>
      <Header />

      <main className="admin-dashboard-page">
        {/* Encabezado */}
        <div className="admin-dashboard-header">
          <div className="admin-header-row">
            <div>
              <h1 className="admin-dashboard-title">💰 Facturación</h1>
              <p className="admin-dashboard-subtitle">
                Gestión de facturas emitidas a las empresas clientes
              </p>
            </div>
            <button 
              className="admin-btn-primary"
              onClick={() => setShowModal(true)}
            >
              + Nueva Factura
            </button>
          </div>
        </div>

        {/* Mensaje de exito/error */}
        {mensaje.texto && (
          <div className={`admin-mensaje ${mensaje.tipo}`}>
            {mensaje.texto}
          </div>
        )}

        {/* Filtros */}
        <div className="admin-filters">
          <button 
            className={`admin-filter-btn ${filtroEstado === "todas" ? "active" : ""}`}
            onClick={() => setFiltroEstado("todas")}
          >
            Todas ({facturas.length})
          </button>
          <button 
            className={`admin-filter-btn ${filtroEstado === "pendiente" ? "active" : ""}`}
            onClick={() => setFiltroEstado("pendiente")}
          >
            Pendientes ({facturas.filter(f => f.estado === "pendiente").length})
          </button>
          <button 
            className={`admin-filter-btn ${filtroEstado === "pagada" ? "active" : ""}`}
            onClick={() => setFiltroEstado("pagada")}
          >
            Pagadas ({facturas.filter(f => f.estado === "pagada").length})
          </button>
          <button 
            className={`admin-filter-btn ${filtroEstado === "vencida" ? "active" : ""}`}
            onClick={() => setFiltroEstado("vencida")}
          >
            Vencidas ({facturas.filter(f => f.estado === "vencida").length})
          </button>
        </div>

        {/* Tabla de facturas con scroll horizontal */}
        <div className="admin-table-container" style={{ overflowX: 'auto' }}>
          {isLoading ? (
            <div className="admin-loading">Cargando facturas...</div>
          ) : facturasFiltradas.length === 0 ? (
            <div className="admin-loading">No hay facturas para mostrar</div>
          ) : (
            <table className="admin-table" style={{ minWidth: '1400px' }}>
              <thead>
                <tr>
                  <th style={{ position: 'sticky', left: 0, background: '#f8fafc', zIndex: 1 }}>Número</th>
                  <th>Empresa</th>
                  <th>Período</th>
                  <th>Subtotal</th>
                  <th>IVA</th>
                  <th>Total USD</th>
                  <th>TC</th>
                  <th>Total ARS</th>
                  <th>Emisión</th>
                  <th>Vencimiento</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {facturasFiltradas.map(factura => {
                  // Verifico si la factura esta vencida (pendiente + fecha pasada)
                  const hoy = new Date();
                  const vencimiento = new Date(factura.vencimiento);
                  const estaVencida = factura.estado === "pendiente" && vencimiento < hoy;
                  const estadoMostrar = estaVencida ? "vencida" : factura.estado;
                  
                  return (
                    <tr key={factura.id}>
                      <td style={{ position: 'sticky', left: 0, background: '#fff', zIndex: 1 }}>
                        <strong>{factura.tipo_comprobante}-{factura.punto_venta}-{factura.numero}</strong>
                      </td>
                      <td>{factura.razon_social || "N/A"}</td>
                      <td>{factura.periodo}</td>
                      <td>{formatMontoUSD(factura.subtotal)}</td>
                      <td>{formatMontoUSD(factura.iva)}</td>
                      <td><strong>{formatMontoUSD(factura.total)}</strong></td>
                      <td>{factura.tipo_cambio ? `$${factura.tipo_cambio}` : "-"}</td>
                      <td>{factura.tipo_cambio ? formatMontoARS(factura.total * factura.tipo_cambio) : "-"}</td>
                      <td>{formatFecha(factura.fecha_emision)}</td>
                      <td>{formatFecha(factura.vencimiento)}</td>
                      <td>
                        <span className={`estado-badge ${getEstadoClass(estadoMostrar)}`}>
                          {estadoMostrar}
                        </span>
                      </td>
                      <td>
                        {(factura.estado === "pendiente" || estaVencida) && (
                          <button 
                            className="admin-btn-small"
                            onClick={() => abrirModalPago(factura)}
                          >
                            {estaVencida ? "Pagar (+10% mora)" : "Registrar Pago"}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Botón volver */}
        <div className="admin-back-section">
          <button 
            className="admin-btn-secondary"
            onClick={() => navigate("/admin")}
          >
            ← Volver 
          </button>
        </div>
      </main>

      {/* Modal Nueva Factura */}
      {showModal && (
        <div className="admin-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <h2>Nueva Factura</h2>
            <form onSubmit={handleCrearFactura}>
              <div className="admin-form-group">
                <label>Empresa *</label>
                <select
                  value={nuevaFactura.cliente_id}
                  onChange={e => setNuevaFactura({...nuevaFactura, cliente_id: e.target.value})}
                  required
                >
                  <option value="">Seleccionar empresa...</option>
                  {clientes.map(c => (
                    <option key={c.id} value={c.id}>{c.razon_social}</option>
                  ))}
                </select>
              </div>

              <div className="admin-form-group">
                <label>Período * (ej: 2025-01)</label>
                <input
                  type="text"
                  placeholder="2025-01"
                  value={nuevaFactura.periodo}
                  onChange={e => setNuevaFactura({...nuevaFactura, periodo: e.target.value})}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Subtotal USD (sin IVA) *</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="8099.00"
                  value={nuevaFactura.subtotal}
                  onChange={e => setNuevaFactura({...nuevaFactura, subtotal: e.target.value})}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Tipo de Cambio (USD → ARS) *</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="1050.00"
                  value={nuevaFactura.tipo_cambio}
                  onChange={e => setNuevaFactura({...nuevaFactura, tipo_cambio: e.target.value})}
                  required
                />
                <small>Valor del dolar en pesos argentinos</small>
              </div>

              {/* Resumen de totales calculados */}
              {nuevaFactura.subtotal && nuevaFactura.tipo_cambio && (
                <div className="admin-factura-resumen">
                  <div className="admin-factura-resumen-row">
                    <span>Subtotal USD:</span>
                    <span>{formatMontoUSD(totalesCalculados.subtotal)}</span>
                  </div>
                  <div className="admin-factura-resumen-row">
                    <span>IVA (21%):</span>
                    <span>{formatMontoUSD(totalesCalculados.iva)}</span>
                  </div>
                  <div className="admin-factura-resumen-row total">
                    <span>Total USD:</span>
                    <span>{formatMontoUSD(totalesCalculados.totalUSD)}</span>
                  </div>
                  <div className="admin-factura-resumen-row total-ars">
                    <span>Total ARS (TC ${totalesCalculados.tipoCambio}):</span>
                    <span>{formatMontoARS(totalesCalculados.totalARS)}</span>
                  </div>
                </div>
              )}

              <div className="admin-form-group">
                <label>Fecha de Vencimiento *</label>
                <input
                  type="date"
                  value={nuevaFactura.vencimiento}
                  onChange={e => setNuevaFactura({...nuevaFactura, vencimiento: e.target.value})}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Tipo de Comprobante</label>
                <select
                  value={nuevaFactura.tipo_comprobante}
                  onChange={e => setNuevaFactura({...nuevaFactura, tipo_comprobante: e.target.value})}
                >
                  <option value="A">Factura A</option>
                  <option value="B">Factura B</option>
                  <option value="C">Factura C</option>
                </select>
              </div>

              <div className="admin-modal-buttons">
                <button type="button" className="admin-btn-secondary" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  Crear Factura
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Registrar Pago */}
      {showPagoModal && facturaSeleccionada && (
        <div className="admin-modal-overlay" onClick={() => setShowPagoModal(false)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <h2>Registrar Pago</h2>
            <p className="admin-modal-subtitle">
              Factura: <strong>{facturaSeleccionada.numero}</strong> - {facturaSeleccionada.razon_social}
            </p>
            <p>Total a pagar: <strong>{formatMontoUSD(facturaSeleccionada.total)}</strong></p>
            
            <form onSubmit={handleRegistrarPago}>
              <div className="admin-form-group">
                <label>Monto Pagado *</label>
                <input
                  type="number"
                  step="0.01"
                  value={nuevoPago.monto_pagado}
                  onChange={e => setNuevoPago({...nuevoPago, monto_pagado: e.target.value})}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Método de Pago *</label>
                <select
                  value={nuevoPago.metodo_pago}
                  onChange={e => setNuevoPago({...nuevoPago, metodo_pago: e.target.value})}
                >
                  <option value="transferencia">Transferencia Bancaria</option>
                  <option value="efectivo">Efectivo</option>
                  <option value="cheque">Cheque</option>
                  <option value="tarjeta">Tarjeta de Crédito</option>
                </select>
              </div>

              <div className="admin-form-group">
                <label>Fecha de Pago *</label>
                <input
                  type="date"
                  value={nuevoPago.fecha_pago}
                  onChange={e => setNuevoPago({...nuevoPago, fecha_pago: e.target.value})}
                  required
                />
                {new Date(nuevoPago.fecha_pago) > new Date(facturaSeleccionada.vencimiento) && (
                  <small className="admin-warning-text">
                    ⚠️ Pago tardío - Se aplicará 10% de mora
                  </small>
                )}
              </div>

              <div className="admin-form-group">
                <label>Referencia/Comprobante</label>
                <input
                  type="text"
                  placeholder="Número de transferencia, etc."
                  value={nuevoPago.referencia_externa}
                  onChange={e => setNuevoPago({...nuevoPago, referencia_externa: e.target.value})}
                />
              </div>

              <div className="admin-modal-buttons">
                <button type="button" className="admin-btn-secondary" onClick={() => setShowPagoModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  Registrar Pago
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Estilos adicionales para el resumen de factura */}
      <style>{`
        .admin-factura-resumen {
          background: #f0fdf4;
          border: 1px solid #86efac;
          border-radius: 10px;
          padding: 16px;
          margin: 16px 0;
        }

        .admin-factura-resumen-row {
          display: flex;
          justify-content: space-between;
          padding: 6px 0;
          font-size: 0.95rem;
        }

        .admin-factura-resumen-row.total {
          border-top: 1px solid #86efac;
          margin-top: 8px;
          padding-top: 12px;
          font-weight: 600;
          color: #005f5a;
        }

        .admin-factura-resumen-row.total-ars {
          font-weight: 700;
          font-size: 1.1rem;
          color: #065f46;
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

        .admin-warning-text {
          color: #92400e;
          font-weight: 500;
        }
      `}</style>
    </>
  );
}