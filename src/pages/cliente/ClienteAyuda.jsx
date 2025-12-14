// ===========================================================
// CLIENTE AYUDA - Centro de ayuda para clientes
// -----------------------------------------------------------
// Esta pantalla es el centro de ayuda para los CLIENTES
// (obras sociales y prepagas) que usan el portal web.
//
// Incluye:
//  - Carrusel de imágenes informativas (auto-rotación cada 5s)
//  - Preguntas frecuentes (FAQ) con acordeón expandible
//  - Información de contacto (email, horario, chat)
//
// El cliente puede resolver dudas comunes sin necesidad de
// contactar a soporte, o encontrar cómo comunicarse si
// necesita ayuda adicional.
//
// Autor: Micaela Bugueyro
// ===========================================================

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import "../../styles/clienteAyuda.css";

// Obtengo la base URL para las imágenes (funciona en dev y en producción)
const BASE_URL = import.meta.env.BASE_URL || "/";

// ===========================================================
// DATOS DEL CARRUSEL
// Las imágenes están en public/img
// ===========================================================
const CARRUSEL_IMAGES = [
  {
    id: 1,
    src: `${BASE_URL}img/carrusel1.png`,
    titulo: "Tecnología de vanguardia",
    descripcion: "Soluciones digitales para tu empresa",
  },
  {
    id: 2,
    src: `${BASE_URL}img/carrusel2.png`,
    titulo: "Atención personalizada",
    descripcion: "Nuestro equipo está para ayudarte",
  },
  {
    id: 3,
    src: `${BASE_URL}img/carrusel3.png`,
    titulo: "Equipo profesional",
    descripcion: "Expertos comprometidos con tu éxito",
  },
];

// ===========================================================
// PREGUNTAS FRECUENTES (FAQ)
// Estas son las dudas más comunes de los clientes
// ===========================================================
const FAQ_DATA = [
  {
    id: 1,
    pregunta: "¿Cómo pago mi factura?",
    respuesta:
      "Podés pagar tu factura desde la sección 'Facturas'. Seleccioná la factura pendiente y hacé clic en 'Pagar'. Aceptamos transferencia bancaria, tarjeta de crédito/débito y MercadoPago.",
  },
  {
    id: 2,
    pregunta: "¿Cómo descargo mi factura en PDF?",
    respuesta:
      "En la sección 'Facturas', cada factura tiene un botón '📥 Descargar PDF'. Hacé clic ahí y se descargará automáticamente.",
  },
  {
    id: 3,
    pregunta: "¿Olvidé mi contraseña, qué hago?",
    respuesta:
      "En la pantalla de login, hacé clic en '¿Olvidaste tu contraseña?'. Te vamos a enviar un email con un enlace para crear una nueva contraseña.",
  },
  {
    id: 4,
    pregunta: "¿Cómo reporto un problema técnico?",
    respuesta:
      "Andá a la sección 'Incidentes' y hacé clic en '+ Nuevo Incidente'. Completá el formulario con el detalle del problema y nuestro equipo te va a responder en 24-48 horas hábiles.",
  },
  {
    id: 5,
    pregunta: "¿Cuáles son los horarios de atención?",
    respuesta:
      "Nuestro equipo de soporte atiende de Lunes a Viernes de 9:00 a 18:00 horas. Podés dejarnos un mensaje fuera de ese horario y te responderemos a la brevedad.",
  },
  {
    id: 6,
    pregunta: "¿Cómo actualizo mis datos de contacto?",
    respuesta:
      "Desde la sección 'Perfil' podés ver tus datos actuales. Para modificar datos sensibles como razón social o CUIT, contactanos por email a contacto@medisoft.com.ar.",
  },
];

// ===========================================================
// COMPONENTE PRINCIPAL
// ===========================================================
export default function ClienteAyuda() {
  const navigate = useNavigate();

  // -----------------------------------------------------------
  // Estados
  // -----------------------------------------------------------
  const [currentSlide, setCurrentSlide] = useState(0);  // Slide actual del carrusel
  const [faqAbierto, setFaqAbierto] = useState(null);   // ID de la pregunta abierta

  // -----------------------------------------------------------
  // Auto-rotación del carrusel cada 5 segundos
  // -----------------------------------------------------------
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === CARRUSEL_IMAGES.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    // Limpio el intervalo cuando se desmonta el componente
    return () => clearInterval(interval);
  }, []);

  // -----------------------------------------------------------
  // Navegación del carrusel
  // -----------------------------------------------------------
  const irAnterior = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? CARRUSEL_IMAGES.length - 1 : prev - 1
    );
  };

  const irSiguiente = () => {
    setCurrentSlide((prev) =>
      prev === CARRUSEL_IMAGES.length - 1 ? 0 : prev + 1
    );
  };

  const irASlide = (index) => {
    setCurrentSlide(index);
  };

  // -----------------------------------------------------------
  // Toggle para abrir/cerrar preguntas del FAQ
  // -----------------------------------------------------------
  const toggleFaq = (id) => {
    setFaqAbierto(faqAbierto === id ? null : id);
  };

  // -----------------------------------------------------------
  // Volver al dashboard del cliente
  // -----------------------------------------------------------
  const volverAlDashboard = () => {
    navigate("/cliente");
  };

  // -----------------------------------------------------------
  // Render principal
  // -----------------------------------------------------------
  return (
    <>
      <Header />

      <main className="cliente-ayuda-page">
        {/* =====================================================
            HEADER DE LA PÁGINA
            ===================================================== */}
        <div className="cliente-ayuda-header">
          <button className="btn-volver" onClick={volverAlDashboard}>
            ← Volver
          </button>
          <div className="cliente-ayuda-title-wrap">
            <h1 className="cliente-ayuda-title">❓ Ayuda </h1>
            <p className="cliente-ayuda-subtitle">
              Encontrá respuestas a tus preguntas o contactanos directamente.
            </p>
          </div>
        </div>

        <div className="cliente-ayuda-content">
          {/* =====================================================
              SECCIÓN CARRUSEL
              Imágenes informativas con auto-rotación
              ===================================================== */}
          <section className="ayuda-carrusel-section">
            <div className="ayuda-carrusel">
              <div className="carrusel-container">
                {CARRUSEL_IMAGES.map((img, index) => (
                  <div
                    key={img.id}
                    className={`carrusel-slide ${
                      index === currentSlide ? "active" : ""
                    }`}
                  >
                    <img src={img.src} alt={img.titulo} />
                    <div className="carrusel-overlay">
                      <h3>{img.titulo}</h3>
                      <p>{img.descripcion}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Botones de navegación */}
              <button className="carrusel-btn carrusel-prev" onClick={irAnterior}>
                ‹
              </button>
              <button className="carrusel-btn carrusel-next" onClick={irSiguiente}>
                ›
              </button>

              {/* Indicadores (dots) */}
              <div className="carrusel-dots">
                {CARRUSEL_IMAGES.map((_, index) => (
                  <button
                    key={index}
                    className={`carrusel-dot ${
                      index === currentSlide ? "active" : ""
                    }`}
                    onClick={() => irASlide(index)}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* =====================================================
              SECCIÓN PREGUNTAS FRECUENTES (FAQ)
              Acordeón expandible con las dudas más comunes
              ===================================================== */}
          <section className="ayuda-faq-section">
            <h2 className="section-title">📋 Preguntas Frecuentes</h2>

            <div className="faq-lista">
              {FAQ_DATA.map((faq) => (
                <div
                  key={faq.id}
                  className={`faq-item ${faqAbierto === faq.id ? "abierto" : ""}`}
                >
                  <button
                    className="faq-pregunta"
                    onClick={() => toggleFaq(faq.id)}
                  >
                    <span>{faq.pregunta}</span>
                    <span className="faq-icon">
                      {faqAbierto === faq.id ? "−" : "+"}
                    </span>
                  </button>
                  {faqAbierto === faq.id && (
                    <div className="faq-respuesta">
                      <p>{faq.respuesta}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* =====================================================
              SECCIÓN CONTACTO
              Información de contacto para ayuda adicional
              ===================================================== */}
          <section className="ayuda-contacto-section">
            <h2 className="section-title">📞 Contactanos</h2>

            <div className="contacto-cards">
              {/* Email */}
              <div className="contacto-card">
                <span className="contacto-icon">📧</span>
                <h3>Email</h3>
                <p>contacto@medisoft.com.ar</p>
              </div>

              {/* Horario */}
              <div className="contacto-card">
                <span className="contacto-icon">🕐</span>
                <h3>Horario de atención</h3>
                <p>Lunes a Viernes</p>
                <p>9:00 a 18:00 hs</p>
              </div>

              {/* Chat */}
              <div className="contacto-card">
                <span className="contacto-icon">💬</span>
                <h3>Chat en vivo</h3>
                <p>Usá el chatbot en la esquina inferior derecha</p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}