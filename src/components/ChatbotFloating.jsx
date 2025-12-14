// ===========================================================
// ARCHIVO: ChatbotFloating.jsx
// -----------------------------------------------------------
// Chatbot flotante que aparece en todas las páginas de la web.
// Uso la misma API que la app móvil (chatbot_mensajes.php).
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import "./ChatbotFloating.css";

// URL base de la API (misma que usa la app móvil)
const API_BASE_URL = "https://medisoft.com.ar/medisoft_api/api/medisoft_api";

// ===========================================================
// OPCIONES DEL MENÚ PRINCIPAL
// Son las mismas que uso en la app Android
// ===========================================================
const MENU_OPTIONS = [
  { id: 1, texto: "📄 Ver mis facturas", keyword: "facturas" },
  { id: 2, texto: "💳 Consultar pagos", keyword: "pagos" },
  { id: 3, texto: "🔧 Reportar un problema", keyword: "problema" },
  { id: 4, texto: "📞 Contactar soporte", keyword: "soporte" },
  { id: 5, texto: "❓ Preguntas frecuentes", keyword: "faq" },
  { id: 6, texto: "👤 Mi cuenta", keyword: "cuenta" },
];

// ===========================================================
// RESPUESTAS AUTOMÁTICAS
// Cada opción tiene su respuesta predefinida
// ===========================================================
const RESPUESTAS_AUTOMATICAS = {
  facturas: `📄 **Tus facturas**

Para ver tus facturas, andá a la sección "Facturas" en el menú principal.

Ahí vas a encontrar:
- Facturas pendientes de pago
- Facturas pagadas
- Facturas vencidas

También podés descargar cada factura en PDF.

¿Necesitás ayuda con algo más?`,

  pagos: `💳 **Consulta de pagos**

Para ver tu historial de pagos, ingresá a la sección "Pagos".

Vas a poder ver:
- Todos los pagos realizados
- Fecha y monto de cada pago
- Estado de cada transacción

¿Hay algo más en lo que pueda ayudarte?`,

  problema: `🔧 **Reportar un problema**

Para reportar un problema técnico o de facturación:

1. Andá a la sección "Incidentes"
2. Tocá "Nuevo incidente"
3. Describí el problema con el mayor detalle posible

Nuestro equipo responde en 24-48 horas hábiles.

¿Querés que te ayude con algo más?`,

  soporte: `📞 **Contacto con soporte**

Podés contactarnos por:

📧 Email: contacto@medisoft.com.ar
🕐 Horario: Lunes a Viernes de 9:00 a 18:00

¿Necesitás algo más?`,

  faq: `❓ **Preguntas frecuentes**

**¿Cómo pago mi factura?**
Desde la sección Facturas, seleccioná la factura y tocá "Pagar".

**¿Cómo descargo mi factura en PDF?**
En la lista de facturas, tocá el ícono de descarga.

**¿Olvidé mi contraseña?**
En el login, tocá "¿Olvidaste tu contraseña?".

¿Tenés alguna otra consulta?`,

  cuenta: `👤 **Tu cuenta**

Desde la sección "Perfil" podés:

- Ver tus datos personales
- Actualizar tu email y teléfono
- Cambiar tu contraseña

¿Puedo ayudarte con algo más?`,

  default: `¡Hola! 👋 Soy el asistente virtual de Medisoft.

Elegí una opción del menú o escribime tu consulta.`,
};

// ===========================================================
// COMPONENTE PRINCIPAL
// ===========================================================
export default function ChatbotFloating() {
  // Acá controlo si el chat está abierto o cerrado
  const [isOpen, setIsOpen] = useState(false);

  // Lista de mensajes de la conversación
  const [mensajes, setMensajes] = useState([]);

  // Texto que está escribiendo el usuario
  const [inputText, setInputText] = useState("");

  // Flag para mostrar "escribiendo..." cuando el bot responde
  const [isTyping, setIsTyping] = useState(false);

  // Flag para mostrar el menú de opciones
  const [showMenu, setShowMenu] = useState(true);

  // Referencia para el scroll automático
  const messagesEndRef = useRef(null);

  // Obtengo los datos del usuario del contexto
  const { user, isAuthenticated } = useAuth();

  // ===========================================================
  // Al abrir el chat, muestro el mensaje de bienvenida
  // ===========================================================
  useEffect(() => {
    if (isOpen && mensajes.length === 0) {
      const mensajeBienvenida = {
        id: Date.now(),
        texto: RESPUESTAS_AUTOMATICAS.default,
        esUsuario: false,
        fecha: new Date().toISOString(),
      };
      setMensajes([mensajeBienvenida]);
    }
  }, [isOpen, mensajes.length]);

  // ===========================================================
  // Scroll automático al último mensaje
  // ===========================================================
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [mensajes]);

  // ===========================================================
  // Función para enviar un mensaje
  // ===========================================================
  const enviarMensaje = async (texto, esOpcionMenu = false) => {
    if (!texto.trim()) return;

    // Creo el mensaje del usuario
    const mensajeUsuario = {
      id: Date.now(),
      texto: texto,
      esUsuario: true,
      fecha: new Date().toISOString(),
    };

    // Agrego el mensaje a la lista
    setMensajes((prev) => [...prev, mensajeUsuario]);
    setInputText("");
    setShowMenu(false);

    // Guardo en la BD si está logueado
    if (isAuthenticated && user?.id) {
      guardarMensajeEnBD(user.id, texto, true);
    }

    // Muestro "escribiendo..."
    setIsTyping(true);

    // Simulo delay del bot
    setTimeout(() => {
      const respuesta = obtenerRespuesta(texto, esOpcionMenu);

      const mensajeBot = {
        id: Date.now() + 1,
        texto: respuesta,
        esUsuario: false,
        fecha: new Date().toISOString(),
      };

      setMensajes((prev) => [...prev, mensajeBot]);
      setIsTyping(false);
      setShowMenu(true);

      // Guardo respuesta en BD
      if (isAuthenticated && user?.id) {
        guardarMensajeEnBD(user.id, respuesta, false);
      }
    }, 1000);
  };

  // ===========================================================
  // Función para obtener la respuesta según el texto
  // ===========================================================
  const obtenerRespuesta = (texto, esOpcionMenu) => {
    const textoLower = texto.toLowerCase();

    // Si es una opción del menú, busco por keyword
    if (esOpcionMenu) {
      const opcion = MENU_OPTIONS.find((opt) => texto.includes(opt.texto));
      if (opcion) {
        return RESPUESTAS_AUTOMATICAS[opcion.keyword];
      }
    }

    // Busco palabras clave
    if (textoLower.includes("factura")) return RESPUESTAS_AUTOMATICAS.facturas;
    if (textoLower.includes("pago")) return RESPUESTAS_AUTOMATICAS.pagos;
    if (textoLower.includes("problema")) return RESPUESTAS_AUTOMATICAS.problema;
    if (textoLower.includes("soporte")) return RESPUESTAS_AUTOMATICAS.soporte;
    if (textoLower.includes("pregunta")) return RESPUESTAS_AUTOMATICAS.faq;
    if (textoLower.includes("cuenta")) return RESPUESTAS_AUTOMATICAS.cuenta;

    // Respuesta por defecto
    return `Gracias por tu mensaje. 

Podés seleccionar una opción del menú o contactar a soporte para ayuda personalizada.`;
  };

  // ===========================================================
  // Función para guardar mensajes en la base de datos
  // ===========================================================
  const guardarMensajeEnBD = async (usuarioId, texto, esUsuario) => {
    try {
      await fetch(`${API_BASE_URL}/chatbot_mensajes.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "guardar",
          usuario_id: usuarioId,
          texto: texto,
          es_usuario: esUsuario ? 1 : 0,
        }),
      });
    } catch (error) {
      console.error("Error guardando mensaje:", error);
    }
  };

  // ===========================================================
  // Clic en opción del menú
  // ===========================================================
  const handleMenuClick = (opcion) => {
    enviarMensaje(opcion.texto, true);
  };

  // ===========================================================
  // Envío del formulario
  // ===========================================================
  const handleSubmit = (e) => {
    e.preventDefault();
    enviarMensaje(inputText, false);
  };

  // ===========================================================
  // Abrir/cerrar chat
  // ===========================================================
  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  // ===========================================================
  // RENDER
  // ===========================================================
  return (
    <div className="chatbot-floating">
      {/* VENTANA DEL CHAT */}
      {isOpen && (
        <div className="chatbot-window">
          {/* HEADER */}
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-avatar">🤖</div>
              <div className="chatbot-header-text">
                <span className="chatbot-title">Asistente Medisoft</span>
                <span className="chatbot-status">En línea</span>
              </div>
            </div>
            <button className="chatbot-close-btn" onClick={toggleChat}>
              ✕
            </button>
          </div>

          {/* MENSAJES */}
          <div className="chatbot-body">
            {mensajes.map((msg) => (
              <div
                key={msg.id}
                className={`chatbot-message ${
                  msg.esUsuario ? "user-message" : "bot-message"
                }`}
              >
                <div className="chatbot-message-content">
                  {msg.texto.split("\n").map((linea, idx) => (
                    <span key={idx}>
                      {linea}
                      <br />
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="chatbot-message bot-message">
                <div className="chatbot-typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* MENÚ DE OPCIONES */}
          {showMenu && (
            <div className="chatbot-menu">
              <p className="chatbot-menu-title">Opciones rápidas:</p>
              <div className="chatbot-menu-options">
                {MENU_OPTIONS.map((opcion) => (
                  <button
                    key={opcion.id}
                    className="chatbot-menu-btn"
                    onClick={() => handleMenuClick(opcion)}
                  >
                    {opcion.texto}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* INPUT */}
          <form className="chatbot-footer" onSubmit={handleSubmit}>
            <input
              type="text"
              className="chatbot-input"
              placeholder="Escribí tu mensaje..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <button
              type="submit"
              className="chatbot-send-btn"
              disabled={!inputText.trim()}
            >
              ➤
            </button>
          </form>
        </div>
      )}

      {/* BOTÓN FLOTANTE */}
      <button
        className={`chatbot-fab ${isOpen ? "chatbot-fab-active" : ""}`}
        onClick={toggleChat}
      >
        {isOpen ? "✕" : "💬"}
      </button>
    </div>
  );
}