import React from 'react';

export default function PlaceholderPage({ title }) {
  return (
    <div className="container" style={{ padding: '3rem 1.5rem' }}>
      <div className="card">
        <h2>{title}</h2>
        <p style={{ color: 'var(--text-muted)' }}>Phase 1 Foundation route placeholder.</p>
      </div>
    </div>
  );
}
