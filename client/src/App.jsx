import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';
import { ModalProvider, useModal } from './context/ModalContext';
import { AuthProvider } from './context/AuthContext';
import BackgroundLayer from './components/BackgroundLayer';
import CustomizeThemeDrawer from './components/CustomizeThemeDrawer';
import FloatingAiChat from './components/FloatingAiChat';
import PublicLayout from './components/PublicLayout';
import AppLayout from './components/AppLayout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SsoCallbackPage from './pages/SsoCallbackPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import RoadmapsPage from './pages/RoadmapsPage';
import RoadmapDetailPage from './pages/RoadmapDetailPage';
import LearningPlannerPage from './pages/LearningPlannerPage';
import ProjectsPage from './pages/ProjectsPage';
import ResumeBuilderPage from './pages/ResumeBuilderPage';
import PortfolioBuilderPage from './pages/PortfolioBuilderPage';

function RouteChangeEffects() {
  const { pathname } = useLocation();
  const { closeModal } = useModal();

  useEffect(() => {
    closeModal();
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }, [pathname, closeModal]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <ThemeProvider>
          <ModalProvider>
            <AuthProvider>
              <BackgroundLayer />
              <CustomizeThemeDrawer />
              <FloatingAiChat />
              <RouteChangeEffects />
              <Routes>
                <Route element={<PublicLayout />}>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/sso-callback" element={<SsoCallbackPage />} />
                </Route>

                <Route element={<AppLayout />}>
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/roadmaps" element={<RoadmapsPage />} />
                  <Route path="/roadmaps/:slug" element={<RoadmapDetailPage />} />
                  <Route path="/learning" element={<LearningPlannerPage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/resume" element={<ResumeBuilderPage />} />
                  <Route path="/portfolio" element={<PortfolioBuilderPage />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AuthProvider>
          </ModalProvider>
        </ThemeProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
