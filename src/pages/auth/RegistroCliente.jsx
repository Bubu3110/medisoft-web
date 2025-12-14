// src/pages/auth/RegistroCliente.jsx
// Pantalla de registro de CLIENTE para el portal web de Medisoft.
// Acá permito que el cliente que contrata el software (obra social / prepaga)
// pueda crear su cuenta para acceder al sistema web.
//
// Autor: Micaela Bugueyro

import React, { useState } from "react";
import Header from "../../components/Header";
import logoMedisoft from "../../assets/logo-medisoft.png";
import { API_BASE_URL } from "../../config/api";

export default function RegistroCliente() {
  // Estado del formulario
  const [formData, setFormData] = useState({
    razonSocial: "",
    email: "",
    dniCuit: "",
    telefono: "",
    password: "",
    passwordConfirmation: "",
  });

  // Estado para mostrar/ocultar contraseñas
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  // Estado para mostrar errores de validación por campo
  const [errors, setErrors] = useState({});
  
  // Mensaje general (éxito o error que viene del backend)
  const [mensaje, setMensaje] = useState("");
  
  // Flag para deshabilitar el botón mientras se envía la request
  const [enviando, setEnviando] = useState(false);

  // handleChange:
  // Actualizo el estado del formulario y limpio el error de ese campo
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // validate:
  // Validaciones de front antes de llamar a la API
  const validate = () => {
    const newErrors = {};

    // RAZÓN SOCIAL / EMPRESA
    if (!formData.razonSocial.trim()) {
      newErrors.razonSocial = "Ingresá la razón social o nombre de la empresa.";
    }

    // EMAIL
    if (!formData.email.trim()) {
      newErrors.email = "Ingresá un correo electrónico.";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Correo electrónico inválido.";
    }

    // DNI / CUIT / CUIL (7 a 11 dígitos para cubrir todos los casos)
    if (!formData.dniCuit.trim()) {
      newErrors.dniCuit = "Ingresá tu DNI, CUIT o CUIL.";
    } else {
      // Limpio guiones y espacios para validar solo números
      const cleanDniCuit = formData.dniCuit.replace(/[-\s]/g, "");
      if (!/^\d{7,11}$/.test(cleanDniCuit)) {
        newErrors.dniCuit = "El DNI debe tener 7-8 dígitos, o el CUIT/CUIL 11 dígitos.";
      }
    }

    // TELÉFONO (opcional, pero si lo pone tiene que ser válido)
    if (formData.telefono.trim()) {
      const cleanPhone = formData.telefono.replace(/[^0-9+]/g, "");
      if (cleanPhone.length < 8) {
        newErrors.telefono = "El teléfono parece muy corto.";
      }
    }

    // PASSWORD
    if (!formData.password) {
      newErrors.password = "Ingresá una contraseña.";
    } else if (formData.password.length < 6) {
      newErrors.password = "La contraseña debe tener al menos 6 caracteres.";
    }

    // CONFIRMACIÓN
    if (!formData.passwordConfirmation) {
      newErrors.passwordConfirmation = "Confirmá la contraseña.";
    } else if (formData.password !== formData.passwordConfirmation) {
      newErrors.passwordConfirmation = "Las contraseñas no coinciden.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // handleSubmit:
  // Envío del formulario a la API
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");
    setErrors({});

    if (!validate()) return;

    try {
      setEnviando(true);

      // Armo el payload que espera mi API PHP (register.php)
      const payload = {
        nombre: formData.razonSocial.trim(),
        razon_social: formData.razonSocial.trim(),
        email: formData.email.trim(),
        dni: formData.dniCuit.replace(/[-\s]/g, "").trim(),
        cuit: formData.dniCuit.replace(/[-\s]/g, "").trim(),
        telefono: formData.telefono.trim() || null,
        password: formData.password,
        password_confirmation: formData.passwordConfirmation,
      };

      const response = await fetch(`${API_BASE_URL}/register.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.ok === false) {
        const msg =
          data.message ||
          data.error ||
          "Hubo un problema al procesar el registro.";
        throw new Error(msg);
      }

      // Mensaje de éxito
      setMensaje(
        data.message ||
          "Registro exitoso. Revisá tu correo para verificar tu cuenta."
      );

      // Limpio el formulario
      setFormData({
        razonSocial: "",
        email: "",
        dniCuit: "",
        telefono: "",
        password: "",
        passwordConfirmation: "",
      });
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
                    Plataforma de gestión para obras sociales y prepagas.
                  </p>
                </div>
              </div>

              <p className="ms-register-text">
                Desde este formulario vas a poder crear tu cuenta en Medisoft
                para acceder al portal web, consultar facturas, pagos e
                incidentes y mantener la información de tu organización siempre
                actualizada.
              </p>

              <ul className="ms-register-bullets">
                <li>✔ Acceso a facturas y pagos desde la web y la app.</li>
                <li>✔ Consulta y seguimiento de incidentes en tiempo real.</li>
                <li>✔ Información disponible las 24 horas.</li>
                <li>
                  ✔ Diseño pensado para empresas de salud argentinas (obras
                  sociales y prepagas).
                </li>
              </ul>
            </div>

            {/* Columna derecha: formulario */}
            <div className="ms-card ms-register-card">
              <h2 className="ms-register-card-title">Crear cuenta</h2>
              <p className="ms-register-card-text">
                Completá los datos de tu empresa. Vas a recibir un correo para
                confirmar tu cuenta antes de poder ingresar al sistema.
              </p>

              <form onSubmit={handleSubmit} className="ms-register-form">
                {/* RAZÓN SOCIAL / EMPRESA */}
                <div className="ms-form-group">
                  <label htmlFor="razonSocial">Razón Social / Empresa *</label>
                  <input
                    id="razonSocial"
                    name="razonSocial"
                    type="text"
                    className={`ms-input ${errors.razonSocial ? "ms-input-error" : ""}`}
                    placeholder="Ej: Obra Social del Personal de..."
                    value={formData.razonSocial}
                    onChange={handleChange}
                  />
                  {errors.razonSocial && (
                    <span className="ms-error-text">{errors.razonSocial}</span>
                  )}
                </div>

                {/* EMAIL */}
                <div className="ms-form-group">
                  <label htmlFor="email">Correo electrónico *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`ms-input ${errors.email ? "ms-input-error" : ""}`}
                    placeholder="Ej: contacto@empresa.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <span className="ms-error-text">{errors.email}</span>
                  )}
                </div>

                {/* DNI / CUIT / CUIL */}
                <div className="ms-form-group">
                  <label htmlFor="dniCuit">DNI / CUIT / CUIL *</label>
                  <input
                    id="dniCuit"
                    name="dniCuit"
                    type="text"
                    className={`ms-input ${errors.dniCuit ? "ms-input-error" : ""}`}
                    placeholder="Ej: 20-12345678-9 o 12345678"
                    value={formData.dniCuit}
                    onChange={handleChange}
                  />
                  {errors.dniCuit && (
                    <span className="ms-error-text">{errors.dniCuit}</span>
                  )}
                </div>

                {/* TELÉFONO */}
                <div className="ms-form-group">
                  <label htmlFor="telefono">Teléfono / WhatsApp</label>
                  <input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    className={`ms-input ${errors.telefono ? "ms-input-error" : ""}`}
                    placeholder="Ej: 1123456789"
                    value={formData.telefono}
                    onChange={handleChange}
                  />
                  {errors.telefono && (
                    <span className="ms-error-text">{errors.telefono}</span>
                  )}
                </div>

                {/* PASSWORD */}
                <div className="ms-form-group">
                  <label htmlFor="password">Contraseña (mínimo 6 caracteres) *</label>
                  <div className="ms-password-wrapper">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      className={`ms-input ${errors.password ? "ms-input-error" : ""}`}
                      placeholder="Definí una contraseña segura"
                      value={formData.password}
                      onChange={handleChange}
                    />
                    <button
                      type="button"
                      className="ms-password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      title={showPassword ? "Ocultar" : "Ver"}
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                  {errors.password && (
                    <span className="ms-error-text">{errors.password}</span>
                  )}
                </div>

                {/* CONFIRMAR PASSWORD */}
                <div className="ms-form-group">
                  <label htmlFor="passwordConfirmation">Confirmar contraseña *</label>
                  <div className="ms-password-wrapper">
                    <input
                      id="passwordConfirmation"
                      name="passwordConfirmation"
                      type={showPasswordConfirm ? "text" : "password"}
                      className={`ms-input ${errors.passwordConfirmation ? "ms-input-error" : ""}`}
                      placeholder="Repetí la contraseña"
                      value={formData.passwordConfirmation}
                      onChange={handleChange}
                    />
                    <button
                      type="button"
                      className="ms-password-toggle"
                      onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                      title={showPasswordConfirm ? "Ocultar" : "Ver"}
                    >
                      {showPasswordConfirm ? "🙈" : "👁️"}
                    </button>
                  </div>
                  {errors.passwordConfirmation && (
                    <span className="ms-error-text">{errors.passwordConfirmation}</span>
                  )}
                </div>

                {/* Mensaje general (éxito / error) */}
                {mensaje && <p className="ms-register-message">{mensaje}</p>}

                {/* Botón de envío */}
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