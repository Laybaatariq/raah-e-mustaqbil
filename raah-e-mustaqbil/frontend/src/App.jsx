import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

import ProtectedRoute from './components/ProtectedRoute';
import AppLayout from './components/layout/AppLayout';
import { flatNav, extraPages } from './components/layout/navConfig';

// Public pages
import LandingPage from './pages/landing/LandingPage';
import ServicesPage from './pages/landing/ServicesPage';
import HowItWorksPage from './pages/landing/HowItWorksPage';
import AboutPage from './pages/landing/AboutPage';
import ContactPage from './pages/landing/ContactPage';

// Auth pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';

// Signed-in pages
import DashboardPage from './pages/dashboard/DashboardPage';
import PlaceholderPage from './pages/PlaceholderPage';

// Every sidebar item except the dashboard gets a placeholder until its real page is added.
// To replace one: import the real page above and give it its own <Route> before this list.
const placeholderRoutes = [...flatNav, ...extraPages].filter((p) => p.to !== '/dashboard');

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Pages */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/explore" element={<ServicesPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Auth */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            {/* Signed-in app: sidebar + top bar */}
            <Route element={<ProtectedRoute />}>
              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                {placeholderRoutes.map((p) => (
                  <Route key={p.to} path={p.to} element={<PlaceholderPage />} />
                ))}
              </Route>
            </Route>

            {/* Any other link goes back to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;