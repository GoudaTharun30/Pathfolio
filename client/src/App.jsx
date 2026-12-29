import React, { Suspense, lazy, useEffect } from 'react';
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

const LandingPage = lazy(() => import('./pages/LandingPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const SsoCallbackPage = lazy(() => import('./pages/SsoCallbackPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const RoadmapsPage = lazy(() => import('./pages/RoadmapsPage'));
const RoadmapDetailPage = lazy(() => import('./pages/RoadmapDetailPage'));
const LearningPlannerPage = lazy(() => import('./pages/LearningPlannerPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ResumeBuilderPage = lazy(() => import('./pages/ResumeBuilderPage'));
const PortfolioBuilderPage = lazy(() => import('./pages/PortfolioBuilderPage'));

function PageLoader() {
  return (
    <div className="view-loader" role="status" aria-live="polite">
      <div className="view-loader-spinner" aria-hidden="true" />
      <span>Loading page...</span>
    </div>
  );
}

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
              <Suspense fallback={<PageLoader />}>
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
              </Suspense>
            </AuthProvider>
          </ModalProvider>
        </ThemeProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
