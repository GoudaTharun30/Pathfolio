import React, { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import BulbSwitch from './BulbSwitch';
import { useTheme } from '../context/ThemeContext';

export default function PublicLayout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { openCustomizeTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.body.classList.remove('has-app-shell');
    setMobileNavOpen(false);
  }, [location.pathname]);

  const scrollToSection = (sectionId) => {
    setMobileNavOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header id="public-header" className="public-header">
        <div className="container nav-container">
          <a href="/" className="logo" onClick={(e) => { e.preventDefault(); navigate('/'); }}>
            <i className="fa-solid fa-compass" /> Pathfolio<span>.</span>
          </a>
          <ul className={`nav-links${mobileNavOpen ? ' active' : ''}`} id="public-nav-links">
            <li><a href="/" onClick={(e) => { e.preventDefault(); setMobileNavOpen(false); navigate('/'); }}>Home</a></li>
            <li><a href="/#features" onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}>Features</a></li>
            <li><a href="/#connected-journey" onClick={(e) => { e.preventDefault(); scrollToSection('connected-journey'); }}>How It Works</a></li>
            <li><a href="/#faq" onClick={(e) => { e.preventDefault(); scrollToSection('faq'); }}>FAQ</a></li>
            <li className="nav-bulb-desktop-slot">
              <BulbSwitch id="bulb-theme-toggle-public" />
            </li>
            <li>
              <button className="btn btn-outline btn-sm" onClick={() => { setMobileNavOpen(false); openCustomizeTheme(); }} title="Customize Workspace Theme">
                <i className="fa-solid fa-palette" /> Customize
              </button>
            </li>
            <li><button className="btn btn-outline btn-sm" onClick={() => { setMobileNavOpen(false); navigate('/login'); }}>Login</button></li>
            <li><button className="btn btn-primary btn-sm" onClick={() => { setMobileNavOpen(false); navigate('/register'); }}>Sign Up</button></li>
          </ul>
          <div className="mobile-header-actions">
            <div className="mobile-bulb-wrap">
              <BulbSwitch id="bulb-theme-toggle-public-mobile" />
            </div>
            <button className="mobile-menu-btn" onClick={() => setMobileNavOpen(v => !v)} aria-label="Toggle Menu">
              <i className="fa-solid fa-bars" />
            </button>
          </div>
        </div>
      </header>

      <div id="public-viewport">
        <Outlet />
      </div>
    </>
  );
}
