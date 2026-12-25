import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

import ProtectedRoute from './components/ProtectedRoute';
import AppLayout from './components/layout/AppLayout';
import { flatNav, extraPages } from './components/layout/navConfig';

import LandingPage from './pages/landing/LandingPage';
import ServicesPage from './pages/landing/ServicesPage';
import HowItWorksPage from './pages/landing/HowItWorksPage';
import AboutPage from './pages/landing/AboutPage';
import ContactPage from './pages/landing/ContactPage';

import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';

import DashboardPage from './pages/dashboard/DashboardPage';
import CareerDiscoveryPage from './pages/career/CareerDiscoveryPage';
import UniversityMatchPage from './pages/universities/UniversityMatchPage';
import UniversityDetailsPage from './pages/universities/UniversityDetailsPage';
import DecisionJournalPage from './pages/decisionlog/DecisionJournalPage';
import HistoryPage from './pages/history/HistoryPage';
import SavedItemsPage from './pages/saved/SavedItemsPage';
import ReportsPage from './pages/reports/ReportsPage';
import PlaceholderPage from './pages/PlaceholderPage';
import ProgramsPage from './pages/programs/ProgramsPage';
import AdmissionTrackerPage from './pages/practical/AdmissionTrackerPage';
import EntryTestsPage from './pages/practical/EntryTestsPage';
import ScholarshipsPage from './pages/practical/ScholarshipsPage';
import ResearchPage from './pages/research/ResearchPage';
import HumraahiPage from './pages/HumraahiPage';
import SettingsPage from './pages/settings/SettingsPage';
import NotificationsPage from './pages/notifications/NotificationsPage';

const implemented = new Set([
  '/dashboard',
  '/overview',
  '/career',
  '/universities',
  '/programs',
  '/admissions',
  '/test-calendar',
  '/scholarships',
  '/research',
  '/humraahi',
  '/decision-log',
  '/history',
  '/saved',
  '/reports',
  '/settings',
  '/notifications',
]);

const placeholderRoutes = [...flatNav, ...extraPages].filter(
  (page) => !implemented.has(page.to)
);

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/explore" element={<ServicesPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />

            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            <Route element={<ProtectedRoute />}>
              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/overview" element={<DashboardPage />} />
                <Route path="/career" element={<CareerDiscoveryPage />} />
                <Route path="/universities" element={<UniversityMatchPage />} />
                <Route path="/universities/:id" element={<UniversityDetailsPage />} />
                <Route path="/programs" element={<ProgramsPage />} />
                <Route path="/admissions" element={<AdmissionTrackerPage />} />
                <Route path="/test-calendar" element={<EntryTestsPage />} />
                <Route path="/scholarships" element={<ScholarshipsPage />} />
                <Route path="/research" element={<ResearchPage />} />
                <Route path="/humraahi" element={<HumraahiPage />} />
                <Route path="/decision-log" element={<DecisionJournalPage />} />
                <Route path="/history" element={<HistoryPage />} />
                <Route path="/saved" element={<SavedItemsPage />} />
                <Route path="/reports" element={<ReportsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/notifications" element={<NotificationsPage />} />

                {placeholderRoutes.map((page) => (
                  <Route key={page.to} path={page.to} element={<PlaceholderPage />} />
                ))}
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
