// ===========================================================
// ARCHIVO: ClientePagar.jsx
// 
// Pagina para que el cliente pague una factura.
// Integra MercadoPago Checkout Pro para pagar con tarjeta,
// debito o transferencia.
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../../components/Header";
import { useAuth } from "../../context/AuthContext";
import "../../styles/clientePagar.css";

// URL base de la API
const API_BASE_URL = "https://medisoft.com.ar/medisoft_api/api/medisoft_api";

export default function ClientePagar() {
  const navigate = useNavigate();
  const { facturaId } = useParams();
  const { user, cliente, token } = useAuth();

  const [factura, setFactura] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [procesandoPago, setProcesandoPago] = useState(false);
  const [mensaje, setMensaje] = useState("");

  // Para transferencia manual
  const [showTransferencia, setShowTransferencia] = useState(false);
  const [comprobante, setComprobante] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const ALIAS_MP = "micaeladanielab.mp";

  useEffect(() => {
    cargarFactura();
  }, [facturaId, cliente, user]);

  // ===========================================================
  // Obtener ID del cliente de varias fuentes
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

  const cargarFactura = async () => {
    try {
      setIsLoading(true);
      setError("");

      const clienteId = obtenerClienteId();

      if (!clienteId) {
        setTimeout(() => {
          const id = obtenerClienteId();
          if (id) {
            cargarFactura();
          } else {
            setError("No se pudo obtener el ID del cliente");
            setIsLoading(false);
          }
        }, 500);
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/facturas.php?cliente_id=${clienteId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (data.ok || data.success) {
        const facturas = data.data || data.facturas || [];
        const facturaEncontrada = facturas.find(
          (f) => f.id === parseInt(facturaId)
        );

        if (facturaEncontrada) {
          setFactura(facturaEncontrada);
        } else {
          setError("No se encontro la factura");
        }
      } else {
        setError(data.message || "Error al cargar la factura");
      }
    } catch (err) {
      console.error("Error cargando factura:", err);
      setError("Error de conexion");
    } finally {
      setIsLoading(false);
    }
  };

  // ===========================================================
  // Pagar con MercadoPago
  // ===========================================================
  const pagarConMercadoPago = async () => {
    try {
      setProcesandoPago(true);
      setMensaje("");

      const clienteId = obtenerClienteId();
      const monto = factura.monto || factura.total;

      const response = await fetch(`${API_BASE_URL}/mercadopago_crear_preferencia.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          factura_id: factura.id,
          cliente_id: clienteId,
          monto: monto,
          numero_factura: factura.numero || factura.id,
          descripcion: `Factura ${factura.numero || factura.id} - Periodo ${factura.periodo || ''}`,
          email: cliente?.email || user?.email || ""
        }),
      });

      const data = await response.json();

      if (data.ok && data.init_point) {
        // Redirigir a MercadoPago
        window.location.href = data.init_point;
      } else {
        setMensaje("❌ Error al generar el link de pago: " + (data.message || "Intenta de nuevo"));
      }
    } catch (err) {
      console.error("Error creando preferencia:", err);
      setMensaje("❌ Error de conexion. Intenta de nuevo.");
    } finally {
      setProcesandoPago(false);
    }
  };

  const formatearMonto = (monto) => {
    if (!monto && monto !== 0) return "-";
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
    }).format(monto);
  };

  const formatearFecha = (fechaStr) => {
    if (!fechaStr) return "-";
    const fecha = new Date(fechaStr);
    return fecha.toLocaleDateString("es-AR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const handleComprobanteChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setComprobante(file);
    }
  };

  const enviarComprobante = async () => {
    if (!comprobante) {
      setMensaje("Por favor, selecciona una imagen del comprobante");
      return;
    }

    try {
      setEnviando(true);
      setMensaje("");

      const clienteId = obtenerClienteId();

      const formData = new FormData();
      formData.append("factura_id", facturaId);
      formData.append("cliente_id", clienteId);
      formData.append("monto_pagado", factura.monto || factura.total);
      formData.append("metodo_pago", "transferencia");
      formData.append("comprobante", comprobante);

      const response = await fetch(`${API_BASE_URL}/registrar_pago.php`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.ok || data.success) {
        setMensaje("✅ Comprobante enviado correctamente. Tu pago sera verificado en breve.");
        setComprobante(null);
        const fileInput = document.getElementById("comprobante-input");
        if (fileInput) fileInput.value = "";
      } else {
        setMensaje("❌ " + (data.message || "Error al enviar el comprobante"));
      }
    } catch (err) {
      console.error("Error enviando comprobante:", err);
      setMensaje("❌ Error de conexion. Intenta de nuevo.");
    } finally {
      setEnviando(false);
    }
  };

  const copiarAlias = () => {
    navigator.clipboard.writeText(ALIAS_MP);
    setMensaje("✅ Alias copiado al portapapeles");
    setTimeout(() => setMensaje(""), 3000);
  };

  const volver = () => {
    navigate("/cliente/facturas");
  };

  return (
    <>
      <Header />

      <main className="cliente-pagar-page">
        <div className="cliente-pagar-header">
          <button className="btn-volver" onClick={volver}>
            ← Volver a Facturas
          </button>
          <h1 className="cliente-pagar-title">💳 Pagar Factura</h1>
        </div>

        <div className="cliente-pagar-content">
          {isLoading && (
            <div className="cliente-pagar-loading">
              <div className="spinner"></div>
              <p>Cargando datos de la factura...</p>
            </div>
          )}

          {error && !isLoading && (
            <div className="cliente-pagar-error">
              <p>⚠️ {error}</p>
              <button onClick={volver} className="btn-volver-error">
                Volver a Facturas
              </button>
            </div>
          )}

          {!isLoading && !error && factura && (
            <div className="cliente-pagar-grid">
              {/* Datos de la factura */}
              <div className="cliente-pagar-factura-card">
                <h2>📄 Factura a Pagar</h2>
                
                <div className="factura-detalle-row">
                  <span className="detalle-label">Numero:</span>
                  <span className="detalle-valor">#{factura.numero || factura.id}</span>
                </div>
                
                <div className="factura-detalle-row">
                  <span className="detalle-label">Fecha emision:</span>
                  <span className="detalle-valor">{formatearFecha(factura.fecha_emision)}</span>
                </div>
                
                <div className="factura-detalle-row">
                  <span className="detalle-label">Vencimiento:</span>
                  <span className="detalle-valor">{formatearFecha(factura.vencimiento)}</span>
                </div>

                {factura.descripcion && (
                  <div className="factura-detalle-row">
                    <span className="detalle-label">Descripcion:</span>
                    <span className="detalle-valor">{factura.descripcion}</span>
                  </div>
                )}
                
                <div className="factura-detalle-row total">
                  <span className="detalle-label">Total a pagar:</span>
                  <span className="detalle-valor monto">
                    {formatearMonto(factura.monto || factura.total)}
                  </span>
                </div>
              </div>

              {/* Opciones de pago */}
              <div className="cliente-pagar-opciones-card">
                <h2>💰 Elegi como pagar</h2>

                {/* Boton MercadoPago */}
                <button
                  className="btn-mercadopago"
                  onClick={pagarConMercadoPago}
                  disabled={procesandoPago}
                >
                  {procesandoPago ? (
                    "Procesando..."
                  ) : (
                    <>
                      <img 
                        src="https://http2.mlstatic.com/frontend-assets/mp-web-navigation/ui-navigation/6.6.73/mercadopago/logo__large.png" 
                        alt="MercadoPago" 
                        style={{ height: '24px', marginRight: '10px' }}
                      />
                      Pagar con MercadoPago
                    </>
                  )}
                </button>
                <p className="metodo-descripcion">
                  Tarjeta de credito, debito, dinero en cuenta o transferencia
                </p>

                <div className="separador">
                  <span>o</span>
                </div>

                {/* Transferencia manual */}
                <button
                  className="btn-transferencia"
                  onClick={() => setShowTransferencia(!showTransferencia)}
                >
                  🏦 Transferencia bancaria manual
                </button>

                {showTransferencia && (
                  <div className="transferencia-info">
                    <div className="alias-container">
                      <p className="alias-label">Alias:</p>
                      <div className="alias-box">
                        <span className="alias-text">{ALIAS_MP}</span>
                        <button 
                          className="btn-copiar"
                          onClick={copiarAlias}
                          title="Copiar alias"
                        >
                          📋
                        </button>
                      </div>
                    </div>

                    <div className="instrucciones">
                      <p>1. Transferi al alias desde tu banco</p>
                      <p>2. Monto: <strong>{formatearMonto(factura.monto || factura.total)}</strong></p>
                      <p>3. Subi el comprobante abajo</p>
                    </div>

                    <div className="comprobante-upload">
                      <input
                        type="file"
                        id="comprobante-input"
                        accept="image/*"
                        onChange={handleComprobanteChange}
                        className="comprobante-input"
                      />
                      <label htmlFor="comprobante-input" className="comprobante-label">
                        {comprobante ? `📎 ${comprobante.name}` : "📷 Seleccionar comprobante"}
                      </label>
                    </div>

                    {comprobante && (
                      <button
                        className="btn-enviar-comprobante"
                        onClick={enviarComprobante}
                        disabled={enviando}
                      >
                        {enviando ? "Enviando..." : "✅ Enviar Comprobante"}
                      </button>
                    )}
                  </div>
                )}

                {mensaje && (
                  <p className={`pago-mensaje ${mensaje.includes("✅") ? "success" : "error"}`}>
                    {mensaje}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Estilos adicionales */}
      <style>{`
        .cliente-pagar-opciones-card {
          background: white;
          border-radius: 16px;
          padding: 30px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        }
        .cliente-pagar-opciones-card h2 {
          color: #005f5a;
          margin-bottom: 25px;
        }
        .btn-mercadopago {
          width: 100%;
          padding: 16px 24px;
          background: linear-gradient(135deg, #009ee3 0%, #00b1ea 100%);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 18px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 158, 227, 0.4);
        }
        .btn-mercadopago:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 158, 227, 0.5);
        }
        .btn-mercadopago:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .metodo-descripcion {
          text-align: center;
          color: #64748b;
          font-size: 14px;
          margin-top: 10px;
        }
        .separador {
          display: flex;
          align-items: center;
          margin: 25px 0;
        }
        .separador::before,
        .separador::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #e2e8f0;
        }
        .separador span {
          padding: 0 15px;
          color: #94a3b8;
          font-size: 14px;
        }
        .btn-transferencia {
          width: 100%;
          padding: 14px 24px;
          background: white;
          color: #005f5a;
          border: 2px solid #005f5a;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .btn-transferencia:hover {
          background: #f0fdfa;
        }
        .transferencia-info {
          margin-top: 20px;
          padding: 20px;
          background: #f8fafc;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
        }
        .alias-container {
          margin-bottom: 15px;
        }
        .alias-label {
          font-weight: 600;
          color: #334155;
          margin-bottom: 8px;
        }
        .alias-box {
          display: flex;
          align-items: center;
          gap: 10px;
          background: white;
          padding: 12px 15px;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }
        .alias-text {
          font-family: monospace;
          font-size: 16px;
          font-weight: 600;
          color: #005f5a;
          flex: 1;
        }
        .btn-copiar {
          padding: 8px 12px;
          background: #e2e8f0;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 16px;
        }
        .btn-copiar:hover {
          background: #cbd5e1;
        }
        .instrucciones {
          margin: 15px 0;
        }
        .instrucciones p {
          color: #475569;
          margin: 8px 0;
          font-size: 14px;
        }
        .comprobante-upload {
          margin-top: 15px;
        }
        .comprobante-input {
          display: none;
        }
        .comprobante-label {
          display: block;
          padding: 12px 20px;
          background: white;
          border: 2px dashed #cbd5e1;
          border-radius: 8px;
          text-align: center;
          cursor: pointer;
          color: #64748b;
          transition: all 0.3s ease;
        }
        .comprobante-label:hover {
          border-color: #005f5a;
          color: #005f5a;
        }
        .btn-enviar-comprobante {
          width: 100%;
          margin-top: 15px;
          padding: 12px 20px;
          background: #10b981;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .btn-enviar-comprobante:hover:not(:disabled) {
          background: #059669;
        }
        .btn-enviar-comprobante:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .pago-mensaje {
          margin-top: 20px;
          padding: 15px;
          border-radius: 8px;
          text-align: center;
          font-weight: 500;
        }
        .pago-mensaje.success {
          background: #d1fae5;
          color: #065f46;
        }
        .pago-mensaje.error {
          background: #fee2e2;
          color: #991b1b;
        }
      `}</style>
    </>
  );
}