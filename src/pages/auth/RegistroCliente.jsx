// src/pages/auth/RegistroCliente.jsx
// Registro de usuario (similar a la app móvil) pero con layout profesional web.

import React, { useState } from "react";
import Header from "../../components/Header";
import logoMedisoft from "../../assets/logo-medisoft.png";

export default function RegistroCliente() {
  // Estado del formulario: mismos campos que la app
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    dni: "",
    telefono: "",
    password: "",
    passwordConfirmation: "",
    aceptaTerminos: false,
  });

  const [errors, setErrors] = useState({});
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  // Cambio de campos
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Validaciones: espejo de la app, con regla de contraseña 8–10 caracteres
  const validate = () => {
    const newErrors = {};

    // NOMBRE
    if (!formData.nombre.trim()) {
      newErrors.nombre = "Ingresá tu nombre completo.";
    }

    // EMAIL
    if (!formData.email.trim()) {
      newErrors.email = "Ingresá un correo electrónico.";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Correo electrónico inválido.";
    }

    // DNI (7 u 8 dígitos)
    if (!formData.dni.trim()) {
      newErrors.dni = "Ingresá tu DNI.";
    } else if (!/^\d{7,8}$/.test(formData.dni)) {
      newErrors.dni = "El DNI debe tener 7 u 8 dígitos.";
    }

    // TELÉFONO (opcional)
    if (formData.telefono.trim()) {
      const cleanPhone = formData.telefono.replace(/[^0-9+]/g, "");
      // Formato simple: +54911..., o 11 + 8 dígitos
      if (!/^(\+54[0-9]{10,12}|11[0-9]{8})$/.test(cleanPhone)) {
        newErrors.telefono =
          "Formato sugerido: +5491123456789 o 1123456789.";
      }
    }

    // PASSWORD
    if (!formData.password) {
      newErrors.password = "Ingresá una contraseña.";
    } else if (formData.password.length < 8 || formData.password.length > 10) {
      newErrors.password = "La contraseña debe tener entre 8 y 10 caracteres.";
    }

    // CONFIRMACIÓN
    if (!formData.passwordConfirmation) {
      newErrors.passwordConfirmation = "Confirmá la contraseña.";
    } else if (formData.password !== formData.passwordConfirmation) {
      newErrors.passwordConfirmation = "Las contraseñas no coinciden.";
    }

    // TÉRMINOS
    if (!formData.aceptaTerminos) {
      newErrors.aceptaTerminos =
        "Tenés que aceptar los términos y condiciones.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Envío (después conectamos con tu API real)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");

    if (!validate()) return;

    try {
      setEnviando(true);

      // 🔹 Ejemplo de cómo se integraría con tu API (misma que la app):
      //
      // const response = await fetch("https://api.medisoft.com.ar/api/register", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({
      //     nombre: formData.nombre,
      //     email: formData.email,
      //     dni: formData.dni,
      //     telefono: formData.telefono || null,
      //     password: formData.password,
      //     password_confirmation: formData.passwordConfirmation,
      //   }),
      // });
      //
      // const data = await response.json();
      // if (!response.ok) throw new Error(data.message || "Error en el registro");

      console.log("Datos enviados (simulación web):", {
        nombre: formData.nombre,
        email: formData.email,
        dni: formData.dni,
        telefono: formData.telefono || null,
        password: formData.password,
        password_confirmation: formData.passwordConfirmation,
      });

      setMensaje(
        "Registro enviado correctamente. Revisá tu correo para confirmar la cuenta y acceder a Medisoft."
      );

      // Si querés vaciar el formulario después:
      // setFormData({
      //   nombre: "",
      //   email: "",
      //   dni: "",
      //   telefono: "",
      //   password: "",
      //   passwordConfirmation: "",
      //   aceptaTerminos: false,
      // });
    } catch (err) {
      console.error(err);
      setMensaje(
        err.message ||
          "Hubo un problema al procesar el registro. Intentá de nuevo."
      );
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <Header />

      <main className="ms-register-main">
        <section className="ms-register-section">
          <div className="ms-container ms-register-layout">
            {/* Columna izquierda: bienvenida */}
            <div className="ms-register-hero">
              <div className="ms-register-hero-header">
                <div className="ms-register-logo-circle">
                  <img
                    src={logoMedisoft}
                    alt="Medisoft"
                    className="ms-register-logo-img"
                  />
                </div>
                <div>
                  <h1 className="ms-register-title">Bienvenidos a Medisoft</h1>
                  <p className="ms-register-subtitle">
                    Plataforma de gestión para prepagas, obras sociales y
                    clínicas.
                  </p>
                </div>
              </div>

              <p className="ms-register-text">
                Desde este formulario vas a poder crear tu cuenta en Medisoft
                para acceder al portal, ver tus facturas, pagos e incidentes y
                mantener tus datos siempre actualizados.
              </p>

              <ul className="ms-register-bullets">
                <li>✔ Acceso a facturas y pagos desde la web y la app.</li>
                <li>✔ Consulta y seguimiento de incidentes en tiempo real.</li>
                <li>✔ Tus datos siempre disponibles las 24 horas.</li>
                <li>✔ Diseño pensado para instituciones de salud argentinas.</li>
              </ul>
            </div>

            {/* Columna derecha: formulario (campos iguales a la app) */}
            <div className="ms-card ms-register-card">
              <h2 className="ms-register-card-title">Crear cuenta</h2>
              <p className="ms-register-card-text">
                Completá tus datos. Vas a recibir un correo para confirmar tu
                cuenta antes de poder ingresar al sistema.
              </p>

              <form onSubmit={handleSubmit} className="ms-register-form">
                {/* NOMBRE */}
                <div className="ms-form-group">
                  <label htmlFor="nombre">Nombre completo *</label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    className={`ms-input ${
                      errors.nombre ? "ms-input-error" : ""
                    }`}
                    placeholder="Ej: Laura Pérez"
                    value={formData.nombre}
                    onChange={handleChange}
                  />
                  {errors.nombre && (
                    <span className="ms-error-text">{errors.nombre}</span>
                  )}
                </div>

                {/* EMAIL */}
                <div className="ms-form-group">
                  <label htmlFor="email">Correo electrónico *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`ms-input ${
                      errors.email ? "ms-input-error" : ""
                    }`}
                    placeholder="Ej: laura.perez@mail.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <span className="ms-error-text">{errors.email}</span>
                  )}
                </div>

                {/* DNI */}
                <div className="ms-form-group">
                  <label htmlFor="dni">DNI *</label>
                  <input
                    id="dni"
                    name="dni"
                    type="text"
                    className={`ms-input ${errors.dni ? "ms-input-error" : ""}`}
                    placeholder="Ej: 28456789"
                    value={formData.dni}
                    onChange={handleChange}
                  />
                  {errors.dni && (
                    <span className="ms-error-text">{errors.dni}</span>
                  )}
                </div>

                {/* TELÉFONO */}
                <div className="ms-form-group">
                  <label htmlFor="telefono">Teléfono / WhatsApp</label>
                  <input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    className={`ms-input ${
                      errors.telefono ? "ms-input-error" : ""
                    }`}
                    placeholder="Ej: +5491123456789"
                    value={formData.telefono}
                    onChange={handleChange}
                  />
                  {errors.telefono && (
                    <span className="ms-error-text">{errors.telefono}</span>
                  )}
                </div>

                {/* PASSWORD */}
                <div className="ms-form-group">
                  <label htmlFor="password">
                    Contraseña (8 a 10 caracteres) *
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    className={`ms-input ${
                      errors.password ? "ms-input-error" : ""
                    }`}
                    placeholder="Definí una contraseña segura"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  {errors.password && (
                    <span className="ms-error-text">{errors.password}</span>
                  )}
                </div>

                {/* CONFIRMAR PASSWORD */}
                <div className="ms-form-group">
                  <label htmlFor="passwordConfirmation">
                    Confirmar contraseña *
                  </label>
                  <input
                    id="passwordConfirmation"
                    name="passwordConfirmation"
                    type="password"
                    className={`ms-input ${
                      errors.passwordConfirmation ? "ms-input-error" : ""
                    }`}
                    placeholder="Repetí la contraseña"
                    value={formData.passwordConfirmation}
                    onChange={handleChange}
                  />
                  {errors.passwordConfirmation && (
                    <span className="ms-error-text">
                      {errors.passwordConfirmation}
                    </span>
                  )}
                </div>

                {/* TÉRMINOS */}
                <div className="ms-form-group ms-form-group-inline">
                  <input
                    id="aceptaTerminos"
                    name="aceptaTerminos"
                    type="checkbox"
                    checked={formData.aceptaTermimos}
                    onChange={handleChange}
                  />
                  <label htmlFor="aceptaTerminos">
                    Acepto los términos y condiciones del servicio Medisoft.
                  </label>
                </div>
                {errors.aceptaTerminos && (
                  <span className="ms-error-text">
                    {errors.aceptaTerminos}
                  </span>
                )}

                {/* Mensaje general */}
                {mensaje && (
                  <p className="ms-register-message">{mensaje}</p>
                )}

                {/* Botón */}
                <button
                  type="submit"
                  className="ms-btn-primary ms-btn-full"
                  disabled={enviando}
                >
                  {enviando ? "Enviando registro..." : "Registrarme"}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
