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
import CareerDiscoveryPage from './pages/career/CareerDiscoveryPage';
import UniversitiesPage from './pages/universities/UniversitiesPage';
import PlaceholderPage from './pages/PlaceholderPage';

// Every sidebar item gets a placeholder until its real page is added.
// When you add a real page: import it above, give it its own <Route> below,
// and add its path to this list so the placeholder is skipped.
const implemented = new Set(['/dashboard', '/career', '/universities']);
const placeholderRoutes = [...flatNav, ...extraPages].filter((p) => !implemented.has(p.to));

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
                <Route path="/career" element={<CareerDiscoveryPage />} />
                <Route path="/universities" element={<UniversitiesPage />} />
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