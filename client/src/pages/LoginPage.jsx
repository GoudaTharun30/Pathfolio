import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

function ClerkStatusBanner({ clerkStatus }) {
  if (clerkStatus === 'loading') {
    return (
      <div id="clerk-status-banner" style={{ maxWidth: '440px', margin: '1rem auto 0', padding: '0.65rem 1rem', borderRadius: '10px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.6rem', justifyContent: 'center' }}>
        <i className="fa-solid fa-spinner fa-spin" aria-hidden="true" />
        <span>Loading Clerk authentication...</span>
      </div>
    );
  }
  if (clerkStatus === 'error') {
    return (
      <div id="clerk-status-banner" style={{ maxWidth: '440px', margin: '1rem auto 0', padding: '0.65rem 1rem', borderRadius: '10px', background: 'rgba(245, 158, 11, 0.12)', border: '1px solid var(--warning)', color: 'var(--text-main)', fontSize: '0.875rem', textAlign: 'center' }}>
        <i className="fa-solid fa-circle-info" style={{ color: 'var(--warning)' }} /> Clerk sign-in could not be loaded. Use email and password below.
      </div>
    );
  }
  return null;
}

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { clerkStatus, googleAuthLoading, signInWithGoogle, setCurrentUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const data = await API.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      API.setToken(data.token);
      showToast('Login successful!');
      setCurrentUser(data.user);
      navigate('/dashboard');
    } catch {
      setSubmitting(false);
    }
  };

  return (
    <>
      <ClerkStatusBanner clerkStatus={clerkStatus} />
      <div className="container" style={{ minHeight: 'calc(100vh - 80px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem' }}>
        <div className="card paper-fold" style={{ width: '100%', maxWidth: '440px', position: 'relative' }}>
          <div className="washi-tape-top" aria-hidden="true" />
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div className="logo" style={{ justifyContent: 'center', marginBottom: '0.75rem' }}>
              <i className="fa-solid fa-compass" /> Pathfolio<span>.</span>
            </div>
            <h2>Welcome Back</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Log in to access your dashboard, career roadmaps, and portfolio.</p>
          </div>

          <button
            type="button"
            id="google-signin-btn"
            className="btn btn-primary btn-block btn-lg"
            style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
            disabled={googleAuthLoading}
            onClick={() => signInWithGoogle()}
          >
            {googleAuthLoading ? (
              <>
                <i className="fa-solid fa-spinner fa-spin" aria-hidden="true" /> Loading Google...
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path fill="#ffffff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#ffffff" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#ffffff" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#ffffff" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                Continue with Google
              </>
            )}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', margin: '1rem 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
            <span style={{ padding: '0 0.75rem' }}>or log in with password</span>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                id="login-email"
                className="form-control"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                id="login-password"
                className="form-control"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-outline btn-block btn-lg" style={{ marginTop: '1rem' }} id="login-submit-btn" disabled={submitting}>
              {submitting ? (
                <><i className="fa-solid fa-spinner fa-spin" /> Logging in...</>
              ) : (
                <><i className="fa-solid fa-right-to-bracket" /> Log In with Password</>
              )}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Don&apos;t have an account yet? <a href="/register" onClick={(e) => { e.preventDefault(); navigate('/register'); }}>Sign Up</a>
          </div>
        </div>
      </div>
    </>
  );
}
