import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function SsoCallbackPage() {
  const { handleSsoCallback } = useAuth();

  useEffect(() => {
    handleSsoCallback();
  }, [handleSsoCallback]);

  return (
    <div className="container" style={{ minHeight: 'calc(100vh - 80px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: '420px', textAlign: 'center', padding: '2rem' }}>
        <div className="view-loader-spinner" style={{ margin: '0 auto 1rem' }} aria-hidden="true" />
        <h3 style={{ marginBottom: '0.5rem' }}>Completing sign-in...</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
          Redirecting you to your Pathfolio dashboard.
        </p>
      </div>
    </div>
  );
}
