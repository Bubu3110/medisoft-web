// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

// Páginas públicas
import LandingPage from "./pages/LandingPage.jsx";
import Ingreso from "./pages/auth/Ingreso.jsx";
import RegistroCliente from "./pages/auth/RegistroCliente.jsx";

// Portal cliente (usa la misma API que la app móvil)
import LoginCliente from "./pages/auth/LoginCliente.jsx";
import ClienteDashboard from "./pages/ClienteDashboard.jsx";
import ForgotCliente from "./pages/auth/ForgotCliente.jsx";

// Portal interno Medisoft (empleados)
import LoginAdmin from "./pages/auth/LoginAdmin.jsx";
import ForgotAdmin from "./pages/auth/ForgotAdmin.jsx";
import ResetAdmin from "./pages/auth/ResetAdmin.jsx";
import Admin2FA from "./pages/auth/Admin2FA.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

// Protección de rutas
import PrivateRoute from "./components/PrivateRoute.jsx";

function App() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/ingreso" element={<Ingreso />} />
      <Route path="/registro-cliente" element={<RegistroCliente />} />

      {/* Portal cliente */}
      <Route path="/login-cliente" element={<LoginCliente />} />
      <Route
        path="/cliente"
        element={
          <PrivateRoute>
            <ClienteDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/cliente/olvide-password"
        element={<ForgotCliente />}
      />

      {/* Portal interno Medisoft (empleados) */}
      <Route path="/login-admin" element={<LoginAdmin />} />
      <Route path="/admin/olvide-password" element={<ForgotAdmin />} />
      <Route path="/admin/reset-password" element={<ResetAdmin />} />
      <Route path="/admin-2fa" element={<Admin2FA />} />
      <Route
        path="/admin"
        element={
          <PrivateRoute>
            <AdminDashboard />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;
