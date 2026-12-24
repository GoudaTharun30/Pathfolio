import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API } from '../services/api';
import ModernSelect from '../components/ModernSelect';

export default function LearningPlannerPage() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userPaths, setUserPaths] = useState([]);
  const [activePath, setActivePath] = useState(null);

  const loadPaths = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const paths = await API.request('/learning-plan/paths');
      const list = Array.isArray(paths) ? paths : [];
      setUserPaths(list);
      setActivePath(list.find(p => p.isActive) || list[0] || null);
      setLoading(false);
    } catch (err) {
      setError(err);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPaths();
  }, [loadPaths]);

  const toggleTopic = async (pathId, topicId) => {
    try {
      const res = await API.request(`/learning-plan/paths/${encodeURIComponent(pathId)}/topic-toggle`, {
        method: 'PATCH',
        body: JSON.stringify({ topicId })
      });
      if (res?.path) {
        setActivePath(res.path);
        setUserPaths(prev => prev.map(p => (p._id === res.path._id ? res.path : p)));
      }
    } catch {
      // Handled by API.request
    }
  };

  const switchActivePath = async (pathId) => {
    try {
      await API.request('/learning-plan/paths/set-active', {
        method: 'POST',
        body: JSON.stringify({ pathId })
      });
      await loadPaths();
    } catch {
      // Handled by API.request
    }
  };

  if (loading) {
    return (
      <div className="view-loader" role="status" aria-live="polite">
        <div className="view-loader-spinner" aria-hidden="true" />
        <span>Loading page...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card view-error-card">
        <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: '2.5rem', color: 'var(--warning)', marginBottom: '0.75rem' }} />
        <h3 style={{ marginBottom: '0.5rem' }}>Something went wrong</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>{error.message || 'Failed to load this page.'}</p>
        <button type="button" className="btn btn-primary" onClick={loadPaths}>
          <i className="fa-solid fa-rotate-right" /> Retry
        </button>
      </div>
    );
  }

  if (!activePath) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <i className="fa-solid fa-compass-drafting" style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }} />
        <h2>No Personalized Learning Path Active</h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0.5rem auto 1.5rem' }}>
          Explore Career Roadmaps and choose your available learning time to generate a personalized priority path!
        </p>
        <button className="btn btn-primary btn-lg" onClick={() => navigate('/roadmaps')}>
          <i className="fa-solid fa-map-location-dot" /> Explore Career Roadmaps
        </button>
      </div>
    );
  }

  const path = activePath;
  const progressPct = path.progress || 0;
  const weeks = path.weeks || [];
  const coverage = path.coverage || null;
  const warnings = coverage?.warnings || [];

  const monthsMap = {};
  weeks.forEach(w => {
    const mNum = w.monthNumber || 1;
    if (!monthsMap[mNum]) monthsMap[mNum] = [];
    monthsMap[mNum].push(w);
  });

  return (
    <>
      <div className="card" style={{ marginBottom: '1.5rem', borderColor: 'var(--primary)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '0.3rem' }}>
              <span className="badge badge-primary"><i className="fa-solid fa-compass" /> Active Learning Path</span>
              <span className="badge badge-success"><i className="fa-solid fa-clock" /> {path.durationLabel} • {path.dailyHoursLabel}</span>
              {coverage?.essentialCoveredPct !== undefined && (
                <span className="badge">{coverage.essentialCoveredPct}% Essential Covered</span>
              )}
            </div>
            <h2>{path.roadmapTitle}</h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            {userPaths.length > 1 && (
              <div className="form-group" style={{ marginBottom: 0 }}>
                <ModernSelect
                  id="path-switcher-select"
                  value={path._id}
                  label="Learning Paths"
                  options={userPaths.map(p => ({
                    value: p._id,
                    label: `${p.roadmapTitle} (${p.progress}% completed)`
                  }))}
                  onChange={switchActivePath}
                />
              </div>
            )}
            <button
              className="btn btn-outline btn-sm"
              data-roadmap-slug={path.roadmapSlug}
              onClick={() => navigate(`/roadmaps/${encodeURIComponent(path.roadmapSlug)}`)}
            >
              <i className="fa-solid fa-route" /> View Route
            </button>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/roadmaps')}>
              <i className="fa-solid fa-plus" /> New Career Path
            </button>
          </div>
        </div>

        <div style={{ backgroundColor: 'var(--bg-input)', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.5rem' }}>
            <span>Overall Roadmap Completion</span>
            <span style={{ color: 'var(--primary)' }}>{progressPct}% Progress</span>
          </div>
          <div className="progress-bar-container" style={{ height: '12px' }}>
            <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span><i className="fa-solid fa-calendar" /> Duration: {path.durationLabel} ({path.durationWeeks} Weeks)</span>
            <span><i className="fa-solid fa-bolt" /> Budget: {path.hoursPerWeek} hrs/week ({path.totalCapacityHours} total study hrs)</span>
          </div>
        </div>

        {warnings.length > 0 && (
          <div style={{ marginTop: '1rem', background: 'rgba(245, 158, 11, 0.12)', border: '1px solid var(--warning)', borderRadius: 'var(--radius-md)', padding: '0.85rem 1rem', fontSize: '0.88rem' }}>
            <strong style={{ color: 'var(--warning)', display: 'block', marginBottom: '0.25rem' }}>
              <i className="fa-solid fa-triangle-exclamation" /> Schedule Coverage Notes
            </strong>
            <ul style={{ margin: 0, paddingLeft: '1.2rem', color: 'var(--text-main)' }}>
              {warnings.map((w, idx) => <li key={idx}>{w}</li>)}
            </ul>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {Object.keys(monthsMap).map(monthNum => (
          <div key={monthNum} className="card">
            <h3 className="learning-month-heading">
              <i className="fa-solid fa-calendar-check" style={{ color: 'var(--primary)' }} /> MONTH {Number(monthNum)} SCHEDULE
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {monthsMap[monthNum].map(week => {
                const weekHrs = week.totalHours ?? (week.topics || []).reduce((s, t) => s + (t.allocatedHours ?? t.estimatedHours ?? 0), 0);
                const weekTitleClean = String(week.title || '').replace(/^Week \d+:\s*/, '');
                return (
                  <div key={week.weekNumber} style={{ backgroundColor: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <h4 style={{ fontSize: '1.05rem', margin: 0, color: 'var(--text-main)' }}>
                        Week {Number(week.weekNumber)}: <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>{weekTitleClean}</span>
                      </h4>
                      <span className="badge"><i className="fa-regular fa-clock" /> {weekHrs}h / {path.hoursPerWeek}h</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                      {(week.topics || []).map((topic, tIdx) => {
                        if (topic.type === 'milestone') {
                          return (
                            <div key={`m-${tIdx}`} className="next-step-item" style={{ padding: '0.75rem 1rem', border: '1px dashed #a855f7', background: 'rgba(168, 85, 247, 0.08)' }}>
                              <div className="step-info">
                                <i className="fa-solid fa-diagram-project" style={{ color: '#c084fc', fontSize: '1.1rem' }} />
                                <div>
                                  <strong style={{ fontSize: '0.95rem' }}>{topic.title}</strong>
                                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Project Milestone</div>
                                </div>
                              </div>
                              <button
                                className="btn btn-outline btn-sm"
                                data-roadmap-slug={path.roadmapSlug}
                                onClick={() => navigate(`/projects?roadmap=${encodeURIComponent(path.roadmapSlug)}`)}
                              >
                                View Project
                              </button>
                            </div>
                          );
                        }

                        const hrs = topic.allocatedHours ?? topic.estimatedHours ?? 4;
                        return (
                          <div key={topic.topicId || tIdx} className="next-step-item" style={{ padding: '0.75rem 1rem', ...(topic.completed ? { opacity: 0.6, backgroundColor: 'var(--bg-card)' } : {}) }}>
                            <div className="step-info">
                              <input
                                type="checkbox"
                                checked={Boolean(topic.completed)}
                                style={{ width: '20px', height: '20px', cursor: 'pointer', accentColor: 'var(--primary)' }}
                                data-path-id={path._id}
                                data-topic-id={topic.topicId}
                                onChange={() => toggleTopic(path._id, topic.topicId)}
                              />
                              <div>
                                <strong style={{ fontSize: '0.95rem', textDecoration: topic.completed ? 'line-through' : 'none' }}>{topic.title}</strong>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.15rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
                                  <span className={`badge ${topic.importance === 'essential' ? 'badge-primary' : 'badge-success'}`} style={{ fontSize: '0.65rem' }}>{topic.importance}</span>
                                  {topic.isReview && <span className="badge badge-warning" style={{ fontSize: '0.65rem', color: '#000' }}>25% Review</span>}
                                  {topic.type === 'revision' && <span className="badge badge-primary" style={{ fontSize: '0.65rem' }}>Revision &amp; Prep</span>}
                                  <span><i className="fa-solid fa-clock" /> {hrs}h</span>
                                </div>
                              </div>
                            </div>
                            <div>
                              {topic.completed
                                ? <span className="badge badge-success"><i className="fa-solid fa-check" /> Finished</span>
                                : <span className="badge">In Progress</span>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
