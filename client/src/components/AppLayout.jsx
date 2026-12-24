import React, { useEffect, useRef, useState } from 'react';
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import BulbSwitch from './BulbSwitch';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { safeUrl } from '../utils/escapeHtml';

const ROUTE_TITLES = [
  { prefix: '/dashboard', title: 'Dashboard Overview', navId: 'nav-dashboard' },
  { prefix: '/profile', title: 'User Profile', navId: 'nav-profile' },
  { prefix: '/roadmaps/', title: 'Interactive Learning Journey', navId: 'nav-roadmaps' },
  { prefix: '/roadmaps', title: 'Career Roadmaps Explorer', navId: 'nav-roadmaps' },
  { prefix: '/learning', title: 'Learning Planner', navId: 'nav-learning' },
  { prefix: '/projects', title: 'Project Recommendations', navId: 'nav-projects' },
  { prefix: '/resume', title: 'Resume Builder', navId: 'nav-resume' },
  { prefix: '/portfolio', title: 'Portfolio Builder', navId: 'nav-portfolio' }
];

export default function AppLayout() {
  const { currentUser, authReady, logout } = useAuth();
  const { openCustomizeTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const clerkBtnRef = useRef(null);
  const userBtnMountedRef = useRef(false);

  const meta = ROUTE_TITLES.find(r => location.pathname.startsWith(r.prefix)) || ROUTE_TITLES[0];

  useEffect(() => {
    if (currentUser) {
      document.body.classList.add('has-app-shell');
    } else {
      document.body.classList.remove('has-app-shell');
    }
    return () => {
      document.body.classList.remove('has-app-shell');
    };
  }, [currentUser]);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const el = clerkBtnRef.current;
    if (el && window.Clerk && window.Clerk.user && !userBtnMountedRef.current && typeof window.Clerk.mountUserButton === 'function') {
      try {
        el.innerHTML = '';
        window.Clerk.mountUserButton(el);
        userBtnMountedRef.current = true;
      } catch (e) {
        console.error('Failed to mount Clerk UserButton:', e);
      }
    }
  }, [currentUser]);

  if (!authReady) {
    return (
      <div className="view-loader" role="status" aria-live="polite">
        <div className="view-loader-spinner" aria-hidden="true" />
        <span>Loading...</span>
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  const navItems = [
    { id: 'nav-dashboard', path: '/dashboard', icon: 'fa-house', label: 'Dashboard' },
    { id: 'nav-profile', path: '/profile', icon: 'fa-user-gear', label: 'My Profile' },
    { id: 'nav-roadmaps', path: '/roadmaps', icon: 'fa-map-location-dot', label: 'Career Roadmaps' },
    { id: 'nav-learning', path: '/learning', icon: 'fa-list-check', label: 'Learning Planner' },
    { id: 'nav-projects', path: '/projects', icon: 'fa-rocket', label: 'Recommended Projects' },
    { id: 'nav-resume', path: '/resume', icon: 'fa-file-invoice', label: 'Resume Builder' },
    { id: 'nav-portfolio', path: '/portfolio', icon: 'fa-laptop-code', label: 'Portfolio Builder' }
  ];

  return (
    <div id="app-shell" className="app-container" style={{ display: 'flex' }}>
      <aside className={`sidebar${sidebarOpen ? ' active' : ''}`} id="app-sidebar">
        <div className="sidebar-header">
          <a href="/dashboard" className="logo" onClick={(e) => { e.preventDefault(); navigate('/dashboard'); }}>
            <i className="fa-solid fa-compass" /> Pathfolio<span>.</span>
          </a>
        </div>
        <ul className="sidebar-menu">
          {navItems.map(item => (
            <li key={item.id} className={`sidebar-item${meta.navId === item.id ? ' active' : ''}`} id={item.id}>
              <a href={item.path} onClick={(e) => { e.preventDefault(); navigate(item.path); }}>
                <i className={`fa-solid ${item.icon}`} /> {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="sidebar-footer" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button className="btn btn-secondary btn-block btn-sm" onClick={openCustomizeTheme}>
            <i className="fa-solid fa-palette" /> Customize Theme
          </button>
          <button className="btn btn-outline btn-block btn-sm" onClick={logout}>
            <i className="fa-solid fa-arrow-right-from-bracket" /> Logout
          </button>
        </div>
      </aside>

      <div className="main-wrapper">
        <header className="app-header">
          <div className="header-left">
            <button className="hamburger-btn" onClick={() => setSidebarOpen(v => !v)}>
              <i className="fa-solid fa-bars" />
            </button>
            <span className="page-title" id="page-title-heading">{meta.title}</span>
          </div>
          <div className="header-right" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <BulbSwitch id="bulb-theme-toggle-app" />
            <button className="btn btn-outline btn-sm" onClick={openCustomizeTheme} title="Customize Workspace Theme">
              <i className="fa-solid fa-palette" /> Theme
            </button>
            <div id="clerk-user-button" ref={clerkBtnRef} style={{ display: 'flex', alignItems: 'center' }} />
            <div className="user-profile-badge" onClick={() => navigate('/profile')}>
              <div className="user-avatar" id="header-user-avatar">
                {currentUser.imageUrl
                  ? <img src={safeUrl(currentUser.imageUrl)} alt="User Avatar" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                  : (currentUser.name || 'U').charAt(0).toUpperCase()}
              </div>
              <span id="header-user-name" style={{ fontSize: '0.9rem', fontWeight: 600 }}>{currentUser.name || 'User'}</span>
            </div>
          </div>
        </header>

        <main className="content-area view-fade-in" id="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
