import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { API, registerApiHandlers } from '../services/api';
import { useToast } from './ToastContext';
import { useTheme } from './ThemeContext';

const AuthContext = createContext(null);

function withTimeout(promise, ms, label = 'Operation') {
  let timerId;
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      timerId = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
    })
  ]).finally(() => clearTimeout(timerId));
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [clerkStatus, setClerkStatus] = useState('loading');
  const { showToast } = useToast();
  const { config } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const clerkInitPromiseRef = useRef(null);
  const currentUserRef = useRef(null);
  const locationRef = useRef(location.pathname);
  const navigateRef = useRef(navigate);
  const isLoggingOutRef = useRef(false);

  useEffect(() => {
    navigateRef.current = navigate;
  }, [navigate]);

  useEffect(() => {
    currentUserRef.current = currentUser;
  }, [currentUser]);

  useEffect(() => {
    locationRef.current = location.pathname;
  }, [location.pathname]);

  useEffect(() => {
    registerApiHandlers({
      onToast: showToast,
      onUnauthorized: () => {
        if (isLoggingOutRef.current) return;
        setCurrentUser(null);
        navigate('/login');
      }
    });
  }, [showToast, navigate]);

  const getClerkAppearance = useCallback(() => {
    const isDark = config.mode === 'dark';
    const accent = config.accentColor || '#6366f1';
    return {
      variables: {
        colorPrimary: accent,
        colorBackground: isDark ? '#151d30' : '#ffffff',
        colorText: isDark ? '#f8fafc' : '#0f172a',
        colorTextSecondary: isDark ? '#94a3b8' : '#475569',
        colorInputBackground: isDark ? '#0b0f19' : '#f8fafc',
        colorInputText: isDark ? '#f8fafc' : '#0f172a',
        borderRadius: '10px',
        fontFamily: 'Inter, system-ui, sans-serif'
      },
      elements: {
        card: {
          backgroundColor: isDark ? '#151d30' : '#ffffff',
          border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid #e2e8f0',
          boxShadow: isDark ? '0 20px 40px rgba(0,0,0,0.5)' : '0 10px 30px rgba(0,0,0,0.1)'
        },
        headerTitle: { color: isDark ? '#f8fafc' : '#0f172a' },
        headerSubtitle: { color: isDark ? '#94a3b8' : '#475569' },
        socialButtonsBlockButton: {
          backgroundColor: isDark ? '#1e2942' : '#f1f5f9',
          border: isDark ? '1px solid rgba(255,255,255,0.15)' : '1px solid #cbd5e1',
          color: isDark ? '#f8fafc' : '#0f172a',
          '&:hover': { background: isDark ? '#263452' : '#e2e8f0' }
        },
        socialButtonsBlockButtonText: {
          color: isDark ? '#f8fafc' : '#0f172a',
          fontWeight: '500'
        }
      }
    };
  }, [config.mode, config.accentColor]);

  useEffect(() => {
    let active = true;

    async function bootAuth() {
      const token = API.getToken();
      if (token) {
        try {
          const data = await API.request('/auth/me');
          if (active) setCurrentUser(data.user);
        } catch {
          API.removeToken();
          if (active) setCurrentUser(null);
        }
      }
      if (active) setAuthReady(true);

      // Background Clerk initialization
      const initClerk = async () => {
        if (active) setClerkStatus('loading');
        try {
          let publishableKey = window.CLERK_PUBLISHABLE_KEY;
          if (!publishableKey) {
            const clerkScript = document.querySelector('script[data-clerk-publishable-key]');
            if (clerkScript) publishableKey = clerkScript.getAttribute('data-clerk-publishable-key');
          }
          if (!publishableKey) {
            try {
              const cfg = await withTimeout(fetch('/api/config').then(r => r.json()), 5000, 'Fetch /api/config');
              publishableKey = cfg.clerkPublishableKey;
            } catch (e) {
              console.warn('Could not fetch Clerk publishable key from server:', e);
            }
          }

          if (!publishableKey) {
            if (active) setClerkStatus('disabled');
            return;
          }

          const keyParts = String(publishableKey).split('_');
          const clerkDomain = keyParts[2] ? atob(keyParts[2]).slice(0, -1) : '';
          if (clerkDomain && !window.__internal_ClerkUICtor && !document.querySelector('script[data-pathfolio-clerk-ui]')) {
            await withTimeout(
              new Promise((resolve, reject) => {
                const uiScript = document.createElement('script');
                uiScript.src = `https://${clerkDomain}/npm/@clerk/ui@1/dist/ui.browser.js`;
                uiScript.crossOrigin = 'anonymous';
                uiScript.async = true;
                uiScript.setAttribute('data-pathfolio-clerk-ui', 'true');
                uiScript.onload = resolve;
                uiScript.onerror = () => reject(new Error('Failed to load @clerk/ui bundle'));
                document.head.appendChild(uiScript);
              }),
              10000,
              'Load Clerk UI script'
            );
          }

          if (!window.Clerk && !window.ClerkJS && !document.querySelector('script[data-pathfolio-clerk]')) {
            await withTimeout(
              new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = '/clerk-js/clerk.browser.js';
                script.async = true;
                script.setAttribute('data-pathfolio-clerk', 'true');
                script.setAttribute('data-clerk-publishable-key', publishableKey);
                script.onload = resolve;
                script.onerror = () => reject(new Error('Failed to load local /clerk-js/clerk.browser.js'));
                document.head.appendChild(script);
              }),
              8000,
              'Load Clerk script'
            );
          }

          const foundGlobal = await new Promise(resolve => {
            if (window.Clerk || window.ClerkJS) return resolve(true);
            let checks = 0;
            const interval = setInterval(() => {
              checks++;
              if (window.Clerk || window.ClerkJS) {
                clearInterval(interval);
                resolve(true);
              } else if (checks > 60) {
                clearInterval(interval);
                resolve(false);
              }
            }, 100);
          });
          if (!foundGlobal) throw new Error('Clerk script timed out before loading.');

          const clerkLoadOpts = {
            publishableKey,
            ui: { ClerkUI: window.__internal_ClerkUICtor }
          };

          if (window.Clerk) {
            if (!window.Clerk.loaded && typeof window.Clerk.load === 'function') {
              await withTimeout(window.Clerk.load(clerkLoadOpts), 10000, 'Clerk.load');
            }
          } else if (window.ClerkJS) {
            window.Clerk = new window.ClerkJS(publishableKey);
            await withTimeout(window.Clerk.load(clerkLoadOpts), 10000, 'ClerkJS.load');
          }

          if (active) setClerkStatus('ready');

          if (window.Clerk && window.Clerk.user) {
            const clerkUser = window.Clerk.user;
            const primaryEmail = clerkUser.primaryEmailAddress ? clerkUser.primaryEmailAddress.emailAddress : '';
            const fullName = clerkUser.fullName || `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim() || primaryEmail.split('@')[0] || 'User';
            if (active) {
              setCurrentUser(prev => ({
                ...(prev || {}),
                id: clerkUser.id,
                name: fullName,
                email: primaryEmail || prev?.email || '',
                imageUrl: clerkUser.imageUrl || prev?.imageUrl || ''
              }));
            }

            if (window.Clerk.session && typeof window.Clerk.session.getToken === 'function') {
              try {
                const tok = await withTimeout(window.Clerk.session.getToken(), 5000, 'Clerk getToken');
                if (tok) API.setToken(tok);
              } catch (e) {
                console.warn('Error fetching Clerk token after load:', e);
              }
            }

            const p = locationRef.current;
            if (!isLoggingOutRef.current && (p === '/' || p === '/login' || p === '/register')) {
              navigateRef.current('/dashboard');
            }
          }

          if (window.Clerk && typeof window.Clerk.addListener === 'function' && !window.__pathfolioClerkListenerBound) {
            window.__pathfolioClerkListenerBound = true;
            window.Clerk.addListener(async ({ user, session }) => {
              try {
                if (user && session) {
                  if (typeof session.getToken === 'function') {
                    try {
                      const tok = await withTimeout(session.getToken(), 5000, 'Clerk listener getToken');
                      if (tok) API.setToken(tok);
                    } catch (tokenErr) {
                      console.warn('Clerk listener getToken error:', tokenErr);
                    }
                  }
                  const primaryEmail = user.primaryEmailAddress ? user.primaryEmailAddress.emailAddress : '';
                  const fullName = user.fullName || `${user.firstName || ''} ${user.lastName || ''}`.trim() || primaryEmail.split('@')[0] || 'User';
                  setCurrentUser(prev => ({
                    ...(prev || {}),
                    id: user.id,
                    name: fullName,
                    email: primaryEmail || prev?.email || '',
                    imageUrl: user.imageUrl || prev?.imageUrl || ''
                  }));
                  const p = locationRef.current;
                  if (!isLoggingOutRef.current && (p === '/' || p === '/login' || p === '/register')) {
                    navigateRef.current('/dashboard');
                  }
                } else if (currentUserRef.current && String(currentUserRef.current.id).startsWith('user_')) {
                  API.removeToken();
                  setCurrentUser(null);
                  navigateRef.current('/');
                }
              } catch (listenerErr) {
                console.error('Clerk addListener callback error:', listenerErr);
              }
            });
          }
        } catch (err) {
          if (active) setClerkStatus('error');
          console.warn('Clerk initialization error:', err);
        }
      };

      clerkInitPromiseRef.current = initClerk();
    }

    bootAuth();
    return () => { active = false; };
  }, []);

  const authenticateWithGoogle = useCallback(async (btnEl, mode = 'signin') => {
    const origHtml = btnEl ? btnEl.innerHTML : null;
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Loading Google...';
    }
    try {
      if (clerkInitPromiseRef.current) {
        await clerkInitPromiseRef.current;
      }
      const resource = window.Clerk && window.Clerk.loaded && window.Clerk.client
        ? (mode === 'signup' ? window.Clerk.client.signUp : window.Clerk.client.signIn)
        : null;
      if (resource && typeof resource.authenticateWithRedirect === 'function') {
        await resource.authenticateWithRedirect({
          strategy: 'oauth_google',
          redirectUrl: `${window.location.origin}/sso-callback`,
          redirectUrlComplete: '/dashboard'
        });
        return;
      }
      showToast('Google sign-in is unavailable. Please use email and password.', 'warning');
    } catch (err) {
      console.warn('Error starting Google OAuth redirect:', err);
      showToast('Google sign-in is unavailable. Please use email and password.', 'warning');
    } finally {
      if (btnEl && origHtml !== null) {
        btnEl.disabled = false;
        btnEl.innerHTML = origHtml;
      }
    }
  }, [showToast]);

  const signInWithGoogle = useCallback((btnEl) => authenticateWithGoogle(btnEl, 'signin'), [authenticateWithGoogle]);
  const signUpWithGoogle = useCallback((btnEl) => authenticateWithGoogle(btnEl, 'signup'), [authenticateWithGoogle]);

  const handleSsoCallback = useCallback(async () => {
    try {
      if (clerkInitPromiseRef.current) {
        await clerkInitPromiseRef.current;
      }
      if (!window.Clerk || typeof window.Clerk.handleRedirectCallback !== 'function') {
        throw new Error('Clerk handleRedirectCallback unavailable');
      }
      await window.Clerk.handleRedirectCallback(
        {
          signInFallbackRedirectUrl: '/dashboard',
          signUpFallbackRedirectUrl: '/dashboard'
        },
        (to) => {
          let target = '/dashboard';
          if (typeof to === 'string' && to) {
            target = to.startsWith('http') ? new URL(to).pathname : to;
          }
          navigate(target, { replace: true });
          return Promise.resolve();
        }
      );
      if (window.Clerk.user) {
        const clerkUser = window.Clerk.user;
        const primaryEmail = clerkUser.primaryEmailAddress ? clerkUser.primaryEmailAddress.emailAddress : '';
        const fullName = clerkUser.fullName || `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim() || 'User';
        if (window.Clerk.session && typeof window.Clerk.session.getToken === 'function') {
          try {
            const tok = await withTimeout(window.Clerk.session.getToken(), 5000, 'Clerk callback getToken');
            if (tok) API.setToken(tok);
          } catch (e) {
            console.warn('Clerk callback getToken error:', e);
          }
        }
        setCurrentUser({
          id: clerkUser.id,
          name: fullName,
          email: primaryEmail,
          imageUrl: clerkUser.imageUrl
        });
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      console.warn('SSO callback error:', err);
      showToast('Google sign-in is unavailable. Please use email and password.', 'warning');
      navigate('/login', { replace: true });
    }
  }, [navigate, showToast]);

  const logout = useCallback(async () => {
    isLoggingOutRef.current = true;
    if (window.Clerk && window.Clerk.session && typeof window.Clerk.signOut === 'function') {
      try {
        await withTimeout(window.Clerk.signOut(), 5000, 'Clerk.signOut');
      } catch (e) {
        console.warn('Clerk signOut error:', e);
      }
    }
    API.removeToken();
    showToast('Logged out successfully.');
    navigate('/', { replace: true });
    setTimeout(() => {
      setCurrentUser(null);
      isLoggingOutRef.current = false;
    }, 50);
  }, [navigate, showToast]);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        authReady,
        isLoggingOutRef,
        clerkStatus,
        signInWithGoogle,
        signUpWithGoogle,
        handleSsoCallback,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
