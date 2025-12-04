// src/pages/LandingPage.jsx
import React from "react";
import Header from "../components/Header";

export default function LandingPage() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <Header />

      <main className="ms-main">
        {/* HERO / INICIO */}
        <section id="inicio" className="ms-hero-section">
          <div className="ms-container ms-hero">
            <div className="ms-hero-left">
              <h1 className="ms-hero-title">
                Plataforma integral para{" "}
                <span className="ms-hero-highlight">
                  prepagas y obras sociales
                </span>
                .
              </h1>

              <p className="ms-hero-text">
                Medisoft unifica en una sola solución la web administrativa, la
                aplicación móvil de afiliados y el software de gestión interna.
                Está pensada para clínicas, prepagas y obras sociales que
                necesitan modernizar su operación sin perder el control de los
                datos y de los procesos internos.
              </p>

              {/* Chips de funcionalidades */}
              <div className="ms-hero-chips">
                <span className="ms-chip">Facturación y pagos</span>
                <span className="ms-chip">Gestión de incidentes</span>
                <span className="ms-chip">Portal de afiliados 24/7</span>
                <span className="ms-chip">Soporte técnico y auditoría</span>
              </div>

              {/* Botones del hero */}
              <div className="ms-hero-buttons">
                <button
                  className="ms-btn-primary"
                  onClick={() => scrollToSection("contacto")}
                >
                  Quiero una demostración
                </button>

                <button
                  className="ms-btn-outline"
                  onClick={() => scrollToSection("planes")}
                >
                  Ver planes
                </button>
              </div>
            </div>

            {/* Resumen en tiempo real */}
            <aside className="ms-hero-card">
              <h2 className="ms-card-title">
                Resumen operativo en tiempo real
              </h2>

              <div className="ms-stat">
                <span>Afiliados activos</span>
                <strong>+3200</strong>
              </div>
              <div className="ms-stat">
                <span>Facturas emitidas / mes</span>
                <strong>+12500</strong>
              </div>
              <div className="ms-stat">
                <span>Incidentes resueltos</span>
                <strong>98%</strong>
              </div>

              <div className="ms-hero-tags">
                <span className="ms-tag">Panel administrador</span>
                <span className="ms-tag">Portal del cliente</span>
                <span className="ms-tag">Aplicación Android</span>
                <span className="ms-tag">Gestión de pagos</span>
                <span className="ms-tag">Roles y permisos</span>
              </div>
            </aside>
          </div>
        </section>

        {/* QUIÉNES SOMOS */}
        <section id="quienes-somos" className="ms-section">
          <div className="ms-container">
            <h2 className="ms-section-title">Quiénes somos</h2>
            <p className="ms-section-intro">
              Medisoft es una solución local pensada para obras sociales,
              prepagas y clínicas que necesitan un sistema moderno, adaptable a
              la realidad del mercado argentino. Combinamos desarrollo de
              software con conocimiento del sector salud.
            </p>

            <div className="ms-two-columns">
              <div className="ms-card">
                <h3>¿Qué problema resuelvo?</h3>
                <ul>
                  <li>
                    Información dispersa en planillas y sistemas antiguos.
                  </li>
                  <li>Demoras en la facturación y conciliación de pagos.</li>
                  <li>Dificultad para seguir reclamos e incidentes.</li>
                  <li>
                    Poca visibilidad sobre la situación de los afiliados.
                  </li>
                </ul>
              </div>

              <div className="ms-card">
                <h3>¿Qué ofrezco?</h3>
                <ul>
                  <li>Web administrativa + app móvil de afiliados.</li>
                  <li>
                    Software de gestión para administrar facturas, pagos,
                    incidentes y usuarios.
                  </li>
                  <li>
                    Soporte en español y acompañamiento en la implementación.
                  </li>
                  <li>
                    Modelo flexible: SaaS por suscripción o licencia sin
                    entrega de código fuente.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SOLUCIONES */}
        <section id="soluciones" className="ms-section">
          <div className="ms-container">
            <h2 className="ms-section-title">¿Qué resuelvo con Medisoft?</h2>
            <p className="ms-section-intro">
              Centralizo facturación, pagos, incidentes y soporte para obras
              sociales, prepagas y clínicas, usando la misma API que ya tenés
              en la aplicación móvil.
            </p>

            <div className="ms-grid-4">
              <div className="ms-card">
                <h3>Portal de afiliados</h3>
                <p>
                  El afiliado puede ver facturas, pagos e incidentes desde la
                  app móvil o la web, sin llamar al centro de atención.
                </p>
              </div>
              <div className="ms-card">
                <h3>Módulo administrativo</h3>
                <p>
                  Panel de gestión de empresas, planes, usuarios, facturas,
                  pagos e incidentes, usando el backend que definiste en la
                  tesis.
                </p>
              </div>
              <div className="ms-card">
                <h3>Pagos y conciliación</h3>
                <p>
                  Registro de pagos con QR, transferencia u otros medios y
                  luego conciliación con el área contable.
                </p>
              </div>
              <div className="ms-card">
                <h3>Modelo SaaS o licencia</h3>
                <p>
                  La clínica puede alquilar Medisoft como servicio (SaaS) o
                  contratarlo por licencia, siempre sin entrega de código
                  fuente.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PLANES */}
        <section id="planes" className="ms-section">
          <div className="ms-container">
            <h2 className="ms-section-title">
              Planes según cantidad de afiliados
            </h2>
            <p className="ms-section-intro">
              Ajustá el valor del servicio según la cantidad de afiliados que
              tenga la obra social, prepaga o clínica. Los números exactos los
              vas a definir en base a la tesis y la base de datos.
            </p>

            <div className="ms-grid-4">
              <div className="ms-card">
                <h3>Plan Inicial</h3>
                <p>Ideal para instituciones chicas que están empezando.</p>
                <ul>
                  <li>Hasta 500 afiliados.</li>
                  <li>Web administrativa + app móvil.</li>
                  <li>Soporte por correo.</li>
                </ul>
              </div>

              <div className="ms-card">
                <h3>Plan Intermedio</h3>
                <p>Para prepagas y obras sociales en crecimiento.</p>
                <ul>
                  <li>Hasta 5000 afiliados.</li>
                  <li>Informes mensuales de facturación y pagos.</li>
                  <li>Soporte por correo y WhatsApp.</li>
                </ul>
              </div>

              <div className="ms-card">
                <h3>Plan Avanzado</h3>
                <p>Para instituciones con alto volumen de afiliados.</p>
                <ul>
                  <li>Más de 5000 afiliados.</li>
                  <li>Parámetros personalizados y auditorías.</li>
                  <li>Soporte prioritario.</li>
                </ul>
              </div>

              <div className="ms-card">
                <h3>Plan a medida</h3>
                <p>
                  Si la institución necesita algo fuera de estos rangos, se arma
                  una propuesta específica según la tesis y la infraestructura.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="ms-section ms-section-contact">
          <div className="ms-container">
            <h2 className="ms-section-title">Contacto</h2>
            <p className="ms-section-intro">
              Si deseas recibir una demostración, una propuesta comercial o más
              información sobre cómo implementar Medisoft en tu institución,
              podés comunicarte por estos medios:
            </p>

            <div className="ms-two-columns">
              <div className="ms-card">
                <h3>Correo electrónico</h3>
                <p>
                  Enviame un correo y coordinamos una reunión virtual para
                  mostrarte el sistema funcionando.
                </p>
                <p className="ms-contact-email">medisoft@gmail.com</p>
              </div>

              <div className="ms-card">
                <h3>Chatbot de soporte</h3>
                <p>
                  También podés iniciar una consulta desde el chatbot de
                  Medisoft. Es ideal para soporte rápido y preguntas frecuentes
                  sobre el sistema.
                </p>
                <p>
                  Disponibilidad 24 horas al día, 7 días a la semana para
                  consultas técnicas básicas.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="ms-footer">
        © 2025 Medisoft. Desarrollo y soporte para obras sociales, prepagas y
        clínicas.
      </footer>
    </>
  );
}
