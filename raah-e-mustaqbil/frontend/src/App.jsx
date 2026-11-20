import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';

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

// Onboarding
import OnboardingPage from './pages/onboarding/OnboardingPage';

// Dashboard
import DashboardPage from './pages/dashboard/DashboardPage';

// Career
import CareerDiscoveryPage from './pages/career/CareerDiscoveryPage';
import CareerInterviewPage from './pages/career/CareerInterviewPage';
import CareerProcessingPage from './pages/career/CareerProcessingPage';
import CareerReportPage from './pages/career/CareerReportPage';
import CareerDetailsPage from './pages/career/CareerDetailsPage';
import CareerSkillsPage from './pages/career/CareerSkillsPage';
import FutureSimulatorPage from './pages/career/FutureSimulatorPage';

// Universities
import UniversityMatchPage from './pages/universities/UniversityMatchPage';
import UniversityQuestionnairePage from './pages/universities/UniversityQuestionnairePage';
import UniversityResultsPage from './pages/universities/UniversityResultsPage';
import UniversityDetailsPage from './pages/universities/UniversityDetailsPage';
import UniversityComparePage from './pages/universities/UniversityComparePage';

// FYP
import FYPGuidancePage from './pages/fyp/FYPGuidancePage';
import FYPQuestionnairePage from './pages/fyp/FYPQuestionnairePage';
import FYPResultsPage from './pages/fyp/FYPResultsPage';
import FYPTopicDetailsPage from './pages/fyp/FYPTopicDetailsPage';
import FYPStudioPage from './pages/fyp/FYPStudioPage';

// Academic
import AcademicPlannerPage from './pages/academic/AcademicPlannerPage';
import AcademicPlannerSetupPage from './pages/academic/AcademicPlannerSetupPage';
import AcademicRoadmapPage from './pages/academic/AcademicRoadmapPage';

// Jobs
import JobPortalPage from './pages/jobs/JobPortalPage';
import JobDetailsPage from './pages/jobs/JobDetailsPage';
import JobMatchAnalysisPage from './pages/jobs/JobMatchAnalysisPage';

// Profile & misc
import JourneyPage from './pages/profile/JourneyPage';
import ProfilePage from './pages/ProfilePage';
import ReportsPage from './pages/ReportsPage';
import SavedPage from './pages/SavedPage';
import HistoryPage from './pages/HistoryPage';
import NotificationsPage from './pages/NotificationsPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppProvider>
          <BrowserRouter>
          <Routes>
            {/* Public Pages */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/explore" element={<ServicesPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            {/* Onboarding */}
            <Route
              path="/onboarding"
              element={
                <ProtectedRoute role="student">
                  <OnboardingPage />
                </ProtectedRoute>
              }
            />

            {/* Dashboard */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute role="student">
                  <DashboardPage />
                </ProtectedRoute>
              }
            />

            {/* Career */}
            <Route
              path="/career"
              element={
                <ProtectedRoute role="student">
                  <CareerDiscoveryPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/career/interview"
              element={
                <ProtectedRoute role="student">
                  <CareerInterviewPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/career/processing"
              element={
                <ProtectedRoute role="student">
                  <CareerProcessingPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/career/report"
              element={
                <ProtectedRoute role="student">
                  <CareerReportPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/career/results"
              element={
                <ProtectedRoute role="student">
                  <CareerReportPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/career/skills"
              element={
                <ProtectedRoute role="student">
                  <CareerSkillsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/future-simulator"
              element={
                <ProtectedRoute role="student">
                  <FutureSimulatorPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/career/:id"
              element={
                <ProtectedRoute role="student">
                  <CareerDetailsPage />
                </ProtectedRoute>
              }
            />

            {/* Universities */}
            <Route
              path="/universities"
              element={
                <ProtectedRoute role="student">
                  <UniversityMatchPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/universities/questionnaire"
              element={
                <ProtectedRoute role="student">
                  <UniversityQuestionnairePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/universities/results"
              element={
                <ProtectedRoute role="student">
                  <UniversityResultsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/universities/compare"
              element={
                <ProtectedRoute role="student">
                  <UniversityComparePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/universities/:id"
              element={
                <ProtectedRoute role="student">
                  <UniversityDetailsPage />
                </ProtectedRoute>
              }
            />

            {/* FYP */}
            <Route
              path="/fyp"
              element={
                <ProtectedRoute role="student">
                  <FYPGuidancePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/fyp/questionnaire"
              element={
                <ProtectedRoute role="student">
                  <FYPQuestionnairePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/fyp/results"
              element={
                <ProtectedRoute role="student">
                  <FYPResultsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/fyp/studio"
              element={
                <ProtectedRoute role="student">
                  <FYPStudioPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/fyp/:id"
              element={
                <ProtectedRoute role="student">
                  <FYPTopicDetailsPage />
                </ProtectedRoute>
              }
            />

            {/* Academic Planner */}
            <Route
              path="/academic"
              element={
                <ProtectedRoute role="student">
                  <AcademicPlannerPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/academic/setup"
              element={
                <ProtectedRoute role="student">
                  <AcademicPlannerSetupPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/academic/roadmap/:id"
              element={
                <ProtectedRoute role="student">
                  <AcademicRoadmapPage />
                </ProtectedRoute>
              }
            />

            {/* Jobs */}
            <Route
              path="/jobs"
              element={
                <ProtectedRoute role="student">
                  <JobPortalPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/jobs/:id"
              element={
                <ProtectedRoute role="student">
                  <JobDetailsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/jobs/:id/match"
              element={
                <ProtectedRoute role="student">
                  <JobMatchAnalysisPage />
                </ProtectedRoute>
              }
            />

            {/* Journey */}
            <Route
              path="/journey"
              element={
                <ProtectedRoute role="student">
                  <JourneyPage />
                </ProtectedRoute>
              }
            />

            {/* Profile */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute role="student">
                  <ProfilePage />
                </ProtectedRoute>
              }
            />

            {/* Library */}
            <Route
              path="/saved"
              element={
                <ProtectedRoute role="student">
                  <SavedPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/history"
              element={
                <ProtectedRoute role="student">
                  <HistoryPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/reports"
              element={
                <ProtectedRoute role="student">
                  <ReportsPage />
                </ProtectedRoute>
              }
            />

            {/* Account */}
            <Route
              path="/notifications"
              element={
                <ProtectedRoute role="student">
                  <NotificationsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute role="student">
                  <SettingsPage />
                </ProtectedRoute>
              }
            />

            {/* Admin / Institution */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute role="admin">
                  <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',background:'#0A1628',color:'#F8F9FA'}}>
                    <div style={{textAlign:'center'}}>
                      <h1 style={{fontFamily:'Poppins',fontSize:'2rem',marginBottom:'1rem'}}>Admin Dashboard</h1>
                      <p style={{color:'rgba(248,249,250,0.5)'}}>Coming soon</p>
                    </div>
                  </div>
                </ProtectedRoute>
              }
            />
            <Route
              path="/institution"
              element={
                <ProtectedRoute role="institution">
                  <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',background:'#0A1628',color:'#F8F9FA'}}>
                    <div style={{textAlign:'center'}}>
                      <h1 style={{fontFamily:'Poppins',fontSize:'2rem',marginBottom:'1rem'}}>Institution Dashboard</h1>
                      <p style={{color:'rgba(248,249,250,0.5)'}}>Coming soon</p>
                    </div>
                  </div>
                </ProtectedRoute>
              }
            />
          </Routes>
          </BrowserRouter>
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
