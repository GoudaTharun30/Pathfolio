import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';
import { ModalProvider, useModal } from './context/ModalContext';
import { AuthProvider } from './context/AuthContext';
import BackgroundLayer from './components/BackgroundLayer';
import PublicLayout from './components/PublicLayout';
import AppLayout from './components/AppLayout';
import PlaceholderPage from './components/PlaceholderPage';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import RoadmapsPage from './pages/RoadmapsPage';
import RoadmapDetailPage from './pages/RoadmapDetailPage';
import LearningPlannerPage from './pages/LearningPlannerPage';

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
              <RouteChangeEffects />
              <Routes>
                <Route element={<PublicLayout />}>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                </Route>

                <Route element={<AppLayout />}>
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/roadmaps" element={<RoadmapsPage />} />
                  <Route path="/roadmaps/:slug" element={<RoadmapDetailPage />} />
                  <Route path="/learning" element={<LearningPlannerPage />} />
                  <Route path="/projects" element={<PlaceholderPage title="Recommended Projects" />} />
                  <Route path="/resume" element={<PlaceholderPage title="Resume Builder" />} />
                  <Route path="/portfolio" element={<PlaceholderPage title="Portfolio Builder" />} />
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
