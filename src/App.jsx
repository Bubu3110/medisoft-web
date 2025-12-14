// ===========================================================
// ARCHIVO: App.jsx
// -----------------------------------------------------------
// Acá centralizo TODAS las rutas de la aplicación web de Medisoft.
// Divido el sistema en tres áreas:
//   1) Rutas públicas (landing, ingreso inicial y registro del cliente)
//   2) Portal del cliente (empresa que contrata Medisoft)
//   3) Portal interno de Medisoft (empleados / equipo técnico)
// 
// También aplico un componente PrivateRoute para proteger 
// secciones privadas.
//
// Autor: Micaela Bugueyro
// ===========================================================

import React from "react";
import { Routes, Route } from "react-router-dom";

// =====================
// Páginas públicas
// =====================
import LandingPage from "./pages/LandingPage.jsx";
import Ingreso from "./pages/auth/Ingreso.jsx";
import RegistroCliente from "./pages/auth/RegistroCliente.jsx";

// =====================
// Portal cliente (empresas que contratan Medisoft)
// Usa la misma API que la app móvil
// =====================
import LoginCliente from "./pages/auth/LoginCliente.jsx";
import LogoutCliente from "./pages/auth/LogoutCliente.jsx";
import ClienteDashboard from "./pages/ClienteDashboard.jsx";
import ForgotCliente from "./pages/auth/ForgotCliente.jsx";
import ClienteFacturas from "./pages/cliente/ClienteFacturas.jsx";
import ClientePagos from "./pages/cliente/ClientePagos.jsx";
import ClienteIncidentes from "./pages/cliente/ClienteIncidentes.jsx";
import ClientePerfil from "./pages/cliente/ClientePerfil.jsx";
import ClienteAyuda from "./pages/cliente/ClienteAyuda.jsx";
import ClientePagar from "./pages/cliente/ClientePagar.jsx";

// =====================
// Portal interno de Medisoft (usuarios del equipo)
// Autenticación reforzada con 2FA
// =====================
import LoginAdmin from "./pages/auth/LoginAdmin.jsx";
import ForgotAdmin from "./pages/auth/ForgotAdmin.jsx";
import ResetAdmin from "./pages/auth/ResetAdmin.jsx";
import Admin2FA from "./pages/auth/Admin2FA.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import Empresas from "./pages/admin/Empresas.jsx";
import AdminEmpresaForm from "./pages/admin/AdminEmpresaForm.jsx";
import Planes from "./pages/admin/Planes.jsx";
import Facturas from "./pages/admin/Facturas.jsx";
import Soporte from "./pages/admin/Soporte.jsx";
import Auditoria from "./pages/admin/Auditoria.jsx";
import Empleados from "./pages/admin/Empleados.jsx";

// =====================
// Protección de rutas privadas
// =====================
import PrivateRoute from "./components/PrivateRoute.jsx";

// =====================
// CHATBOT FLOTANTE
// Este componente aparece en TODAS las páginas
// =====================
import ChatbotFloating from "./components/ChatbotFloating.jsx";

function App() {
  return (
    <>
      <Routes>

        {/* --------------------------------------------------
           RUTAS PÚBLICAS
           Acceso sin autenticación: landing, ingreso general
           y formulario de registro del cliente.
        -------------------------------------------------- */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/ingreso" element={<Ingreso />} />
        <Route path="/registro-cliente" element={<RegistroCliente />} />


        {/* --------------------------------------------------
           PORTAL DEL CLIENTE
           Esta sección es para la empresa que contrata Medisoft.
           Debe autenticarse con su usuario generado desde la API.
        -------------------------------------------------- */}
        <Route path="/login-cliente" element={<LoginCliente />} />
        
        {/* Pantalla de logout con mensaje de agradecimiento */}
        <Route path="/logout" element={<LogoutCliente />} />

        {/* Dashboard del cliente protegido */}
        <Route
          path="/cliente"
          element={
            <PrivateRoute>
              <ClienteDashboard />
            </PrivateRoute>
          }
        />

        {/* Facturas del cliente */}
        <Route
          path="/cliente/facturas"
          element={
            <PrivateRoute>
              <ClienteFacturas />
            </PrivateRoute>
          }
        />

        {/* Pagar factura */}
        <Route
          path="/cliente/pagar/:facturaId"
          element={
            <PrivateRoute>
              <ClientePagar />
            </PrivateRoute>
          }
        />

        {/* Pagos del cliente */}
        <Route
          path="/cliente/pagos"
          element={
            <PrivateRoute>
              <ClientePagos />
            </PrivateRoute>
          }
        />

        {/* Incidentes del cliente */}
        <Route
          path="/cliente/incidentes"
          element={
            <PrivateRoute>
              <ClienteIncidentes />
            </PrivateRoute>
          }
        />

        {/* Perfil del cliente */}
        <Route
          path="/cliente/perfil"
          element={
            <PrivateRoute>
              <ClientePerfil />
            </PrivateRoute>
          }
        />

        {/* Ayuda del cliente */}
        <Route
          path="/cliente/ayuda"
          element={
            <PrivateRoute>
              <ClienteAyuda />
            </PrivateRoute>
          }
        />

        {/* Recuperación de contraseña del cliente */}
        <Route
          path="/cliente/olvide-password"
          element={<ForgotCliente />}
        />


        {/* --------------------------------------------------
           PORTAL INTERNO DE MEDISOFT (EQUIPO / EMPLEADOS)
           Sistema administrativo con doble autenticación (2FA).
        -------------------------------------------------- */}
        <Route path="/login-admin" element={<LoginAdmin />} />
        <Route path="/admin/olvide-password" element={<ForgotAdmin />} />
        <Route path="/admin/reset-password" element={<ResetAdmin />} />
        <Route path="/admin-2fa" element={<Admin2FA />} />

        {/* Dashboard interno (SIN protección temporal para probar) */}
        <Route path="/admin" element={<AdminDashboard />} />

        {/* Lista de empresas */}
        <Route path="/admin/empresas" element={<Empresas />} />

        {/* Crear nueva empresa */}
        <Route path="/admin/empresas/nueva" element={<AdminEmpresaForm />} />

        {/* Editar empresa existente */}
        <Route path="/admin/empresas/editar/:id" element={<AdminEmpresaForm />} />

        {/* Lista de planes */}
        <Route path="/admin/planes" element={<Planes />} />

        {/* Facturación - Crear facturas y registrar pagos */}
        <Route path="/admin/facturacion" element={<Facturas />} />

        {/* Soporte - Gestión de incidentes */}
        <Route path="/admin/soporte" element={<Soporte />} />

        {/* Auditoría - Registro de acciones del sistema */}
        <Route path="/admin/auditoria" element={<Auditoria />} />

        {/* Empleados - Gestión del personal de Medisoft */}
        <Route path="/admin/empleados" element={<Empleados />} />

      </Routes>

      {/* =====================================================
          CHATBOT FLOTANTE
          Aparece en TODAS las páginas de la web
          ===================================================== */}
      <ChatbotFloating />
    </>
  );
}

export default App;