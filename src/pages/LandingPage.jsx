// src/pages/LandingPage.jsx
// ---------------------------------------------------------------------------
// LandingPage de Medisoft - Enfocada en VENDER el software
// Software de gestión para OBRAS SOCIALES y PREPAGAS
// 
// Autor: Micaela Bugueyro
// ---------------------------------------------------------------------------

import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import "../styles/landing.css";

// Obtengo la base URL para las imágenes (funciona en dev y en producción)
const BASE_URL = import.meta.env.BASE_URL || "/";

export default function LandingPage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Imágenes del carrusel con mensajes de venta
  const slides = [
    {
      image: `${BASE_URL}img/carousel/img1.png`,
      title: "Controla toda tu operación",
      subtitle: "Dashboard con métricas en tiempo real para tomar mejores decisiones"
    },
    {
      image: `${BASE_URL}img/carousel/img2.png`,
      title: "App móvil para tus afiliados",
      subtitle: "Tus afiliados acceden a su información desde cualquier lugar"
    },
    {
      image: `${BASE_URL}img/carousel/img3.png`,
      title: "Tecnología de última generación",
      subtitle: "Infraestructura segura y escalable para tu crecimiento"
    },
    {
      image: `${BASE_URL}img/carousel/img4.png`,
      title: "Modelo SaaS flexible",
      subtitle: "Sin instalaciones, siempre actualizado, pago mensual"
    },
    {
      image: `${BASE_URL}img/carousel/img5.png`,
      title: "Soporte técnico dedicado",
      subtitle: "Equipo local que te acompaña en cada paso"
    }
  ];

  // Auto-play del carrusel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <Header />

      <main className="landing-main">
        {/* ------------------------------------------------------------------
            HERO CON CARRUSEL
           ------------------------------------------------------------------ */}
        <section id="inicio" className="hero-carousel-section">
          <div className="carousel-container">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
              >
                <img src={slide.image} alt={slide.title} className="carousel-image" />
                <div className="carousel-overlay">
                  <div className="carousel-text">
                    <h1>{slide.title}</h1>
                    <p>{slide.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Controles */}
            <button className="carousel-btn prev" onClick={prevSlide} aria-label="Anterior">
              ❮
            </button>
            <button className="carousel-btn next" onClick={nextSlide} aria-label="Siguiente">
              ❯
            </button>

            {/* Indicadores */}
            <div className="carousel-dots">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Ir a slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* CTA debajo del carrusel */}
          <div className="hero-cta">
            <h2>
              Software de gestión para{" "}
              <span className="highlight">prepagas y obras sociales</span>
            </h2>
            <p>
              Administra afiliados, autorizaciones, prestadores y facturación 
              desde una única plataforma con app móvil incluida.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={() => scrollToSection("contacto")}>
                Solicitar demostración
              </button>
              <button className="btn-secondary" onClick={() => scrollToSection("soluciones")}>
                Ver funcionalidades
              </button>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            ¿QUÉ RESUELVE MEDISOFT?
           ------------------------------------------------------------------ */}
        <section id="soluciones" className="section section-gray">
          <div className="container">
            <h2 className="section-title">¿Qué podés resolver con Medisoft?</h2>
            <p className="section-subtitle">
              Todo lo que tu prepaga u obra social necesita para operar de manera eficiente
            </p>

            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">👥</div>
                <h3>Gestión de Afiliados</h3>
                <p>
                  Administra tu padrón completo: altas, bajas, modificaciones, 
                  grupo familiar, categorías y estados.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">✅</div>
                <h3>Autorizaciones Médicas</h3>
                <p>
                  Gestiona solicitudes de prácticas, estudios y medicamentos 
                  con flujo de aprobación configurable.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">🏥</div>
                <h3>Red de Prestadores</h3>
                <p>
                  Controla tu cartilla, convenios, aranceles y liquidaciones 
                  de manera centralizada.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">💰</div>
                <h3>Facturación y Cobranzas</h3>
                <p>
                  Genera facturas automáticas, controla pagos, gestiona 
                  deuda y emite comprobantes electrónicos.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">📊</div>
                <h3>Reportes y Estadísticas</h3>
                <p>
                  Dashboards en tiempo real, informes para Superintendencia 
                  y análisis de siniestralidad.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">📱</div>
                <h3>App para Afiliados</h3>
                <p>
                  Tus afiliados consultan credencial, autorizaciones y 
                  cartilla desde su celular.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            ¿POR QUÉ ELEGIR MEDISOFT?
           ------------------------------------------------------------------ */}
        <section id="quienes-somos" className="section">
          <div className="container">
            <h2 className="section-title">¿Por qué elegir Medisoft?</h2>

            <div className="benefits-grid">
              <div className="benefit-card">
                <div className="benefit-icon">🇦🇷</div>
                <h4>Desarrollado en Argentina</h4>
                <p>Pensado para la normativa y realidad del mercado local</p>
              </div>

              <div className="benefit-card">
                <div className="benefit-icon">🎧</div>
                <h4>Soporte en español</h4>
                <p>Equipo técnico local disponible para ayudarte</p>
              </div>

              <div className="benefit-card">
                <div className="benefit-icon">🔄</div>
                <h4>Actualizaciones constantes</h4>
                <p>Nuevas funcionalidades sin costo adicional</p>
              </div>

              <div className="benefit-card">
                <div className="benefit-icon">⚡</div>
                <h4>Implementación rápida</h4>
                <p>Empezá a operar en semanas, no en meses</p>
              </div>

              <div className="benefit-card">
                <div className="benefit-icon">🎓</div>
                <h4>Capacitación incluida</h4>
                <p>Entrenamos a tu equipo para sacar el máximo provecho</p>
              </div>

              <div className="benefit-card">
                <div className="benefit-icon">🔒</div>
                <h4>Seguridad garantizada</h4>
                <p>Datos encriptados y backups automáticos diarios</p>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            ¿QUÉ INCLUYE?
           ------------------------------------------------------------------ */}
        <section className="section section-dark">
          <div className="container">
            <h2 className="section-title">¿Qué incluye tu licencia?</h2>

            <div className="includes-grid">
              <div className="include-item">
                <div className="include-icon">💻</div>
                <h4>Sistema Web Completo</h4>
                <p>Panel administrativo con todos los módulos</p>
              </div>

              <div className="include-item">
                <div className="include-icon">📱</div>
                <h4>App Móvil</h4>
                <p>Aplicación Android para tus afiliados</p>
              </div>

              <div className="include-item">
                <div className="include-icon">🛠️</div>
                <h4>Soporte Técnico</h4>
                <p>Asistencia por email, chat y teléfono</p>
              </div>

              <div className="include-item">
                <div className="include-icon">📚</div>
                <h4>Capacitación</h4>
                <p>Entrenamiento inicial para tu equipo</p>
              </div>

              <div className="include-item">
                <div className="include-icon">🔄</div>
                <h4>Actualizaciones</h4>
                <p>Nuevas versiones y mejoras incluidas</p>
              </div>

              <div className="include-item">
                <div className="include-icon">☁️</div>
                <h4>Hosting en la Nube</h4>
                <p>Infraestructura segura y escalable</p>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            MODALIDADES
           ------------------------------------------------------------------ */}
        <section id="modalidades" className="section">
          <div className="container">
            <h2 className="section-title">Modalidades de contratación</h2>
            <p className="section-subtitle">
              Elegí la modalidad que mejor se adapte a tu organización
            </p>

            <div className="modalities-grid">
              {/* SaaS */}
              <div className="modality-card">
                <div className="modality-icon">☁️</div>
                <h3>SaaS (Software como Servicio)</h3>
                <p className="modality-description">
                  Accedés al sistema mediante una suscripción mensual. 
                  Nosotros nos encargamos del hosting, actualizaciones y mantenimiento.
                </p>
                <ul className="modality-features">
                  <li>✓ Sin inversión inicial alta</li>
                  <li>✓ Actualizaciones automáticas incluidas</li>
                  <li>✓ Soporte técnico continuo</li>
                  <li>✓ Escalable según tu crecimiento</li>
                  <li>✓ Backups y seguridad gestionados</li>
                  <li>✓ Acceso desde cualquier dispositivo</li>
                </ul>
                <p className="modality-ideal">
                  <strong>Ideal para:</strong> Organizaciones que prefieren costos predecibles 
                  y no quieren preocuparse por la infraestructura técnica.
                </p>
                <button className="btn-modality" onClick={() => scrollToSection("contacto")}>
                  Consultar por SaaS
                </button>
              </div>

              {/* Licencia */}
              <div className="modality-card">
                <div className="modality-icon">🔐</div>
                <h3>Licencia</h3>
                <p className="modality-description">
                  Adquirís una licencia de uso del software para instalarlo 
                  en tu propia infraestructura. Sin entrega de código fuente.
                </p>
                <ul className="modality-features">
                  <li>✓ Pago único o financiado</li>
                  <li>✓ Control total sobre tus datos</li>
                  <li>✓ Instalación en servidores propios</li>
                  <li>✓ Personalización avanzada disponible</li>
                  <li>✓ Sin dependencia de conexión externa</li>
                  <li>✓ Soporte técnico opcional</li>
                </ul>
                <p className="modality-ideal">
                  <strong>Ideal para:</strong> Organizaciones que requieren mayor control 
                  sobre la infraestructura y los datos sensibles.
                </p>
                <button className="btn-modality" onClick={() => scrollToSection("contacto")}>
                  Consultar por Licencia
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            CONTACTO
           ------------------------------------------------------------------ */}
        <section id="contacto" className="section section-contact">
          <div className="container">
            <h2 className="section-title">¿Querés ver Medisoft en acción?</h2>
            <p className="section-subtitle">
              Coordinamos una demostración personalizada sin compromiso
            </p>

            <div className="contact-grid">
              <div className="contact-card">
                <div className="contact-icon">📧</div>
                <h3>Email</h3>
                <p>Escribinos y te respondemos en menos de 24 hs</p>
                <a href="mailto:contacto@medisoft.com.ar" className="contact-link">
                  contacto@medisoft.com.ar
                </a>
              </div>

              <div className="contact-card">
                <div className="contact-icon">📱</div>
                <h3>WhatsApp</h3>
                <p>Chateá con nosotros de forma directa</p>
                <a href="https://wa.me/5491123456789" className="contact-link" target="_blank" rel="noopener noreferrer">
                  +54 9 11 2345-6789
                </a>
              </div>

              <div className="contact-card">
                <div className="contact-icon">💬</div>
                <h3>Chat en vivo</h3>
                <p>Soporte rápido para consultas frecuentes</p>
                <span className="contact-link">Disponible 24/7</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <h3>Medisoft</h3>
              <p>Software de gestión para prepagas y obras sociales</p>
            </div>
            <div className="footer-links">
              <a href="#inicio">Inicio</a>
              <a href="#soluciones">Soluciones</a>
              <a href="#modalidades">Modalidades</a>
              <a href="#contacto">Contacto</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 Medisoft. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </>
  );
}