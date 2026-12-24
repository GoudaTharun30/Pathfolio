import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function DashboardPage() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [state, setState] = useState({ loading: true, error: null, data: null });

  const loadData = async () => {
    setState({ loading: true, error: null, data: null });
    try {
      const [profile, paths, projectProgress, recommendedRes] = await Promise.all([
        API.request('/profile'),
        API.request('/learning-plan/paths'),
        API.request('/projects/progress').catch(() => ({ completed: 0, inProgress: 0 })),
        API.request('/projects/recommended').catch(() => ({ projects: [] }))
      ]);
      setState({
        loading: false,
        error: null,
        data: { profile, paths, projectProgress, recommendedRes }
      });
    } catch (err) {
      setState({ loading: false, error: err, data: null });
    }
  };

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [profile, paths, projectProgress, recommendedRes] = await Promise.all([
          API.request('/profile'),
          API.request('/learning-plan/paths'),
          API.request('/projects/progress').catch(() => ({ completed: 0, inProgress: 0 })),
          API.request('/projects/recommended').catch(() => ({ projects: [] }))
        ]);
        if (active) {
          setState({
            loading: false,
            error: null,
            data: { profile, paths, projectProgress, recommendedRes }
          });
        }
      } catch (err) {
        if (active) setState({ loading: false, error: err, data: null });
      }
    })();
    return () => { active = false; };
  }, []);

  if (state.loading) {
    return (
      <div className="view-loader" role="status" aria-live="polite">
        <div className="view-loader-spinner" aria-hidden="true" />
        <span>Loading page...</span>
      </div>
    );
  }

  if (state.error || !state.data) {
    return (
      <div className="card view-error-card">
        <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: '2.5rem', color: 'var(--warning)', marginBottom: '0.75rem' }} />
        <h3 style={{ marginBottom: '0.5rem' }}>Something went wrong</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>{state.error?.message || 'Failed to load this page.'}</p>
        <button type="button" className="btn btn-primary" onClick={loadData}>
          <i className="fa-solid fa-rotate-right" /> Retry
        </button>
      </div>
    );
  }

  const { profile, paths, projectProgress, recommendedRes } = state.data;
  const activePath = (paths || []).find(p => p.isActive) || (paths || [])[0] || {};
  const userName = profile.basicInfo?.fullName || currentUser?.name || 'Developer';
  const activeRoadmap = activePath.roadmapTitle || 'Full Stack Developer';
  const durationLabel = activePath.durationLabel || '3 Months';
  const learningProgress = Number(activePath.progress) || 0;

  const skillsCount = (profile.skills || []).length;
  const completedProjectsCount = Number(projectProgress?.completed ?? (profile.projects || []).length) || 0;
  const inProgressProjectsCount = Number(projectProgress?.inProgress ?? 0) || 0;
  const nextProject = (recommendedRes?.projects || []).find(p => p.nextUp) || null;
  const activeSlug = recommendedRes?.roadmapSlug || profile.activeRoadmapId || '';

  let profileFields = 0;
  if (profile.basicInfo?.fullName) profileFields += 20;
  if (profile.education?.length) profileFields += 20;
  if (profile.skills?.length) profileFields += 20;
  if (profile.experience?.length || profile.projects?.length) profileFields += 20;
  if (profile.links?.github || profile.links?.linkedin) profileFields += 20;

  return (
    <>
      {/* Welcome Banner */}
      <div className="welcome-banner paper-fold">
        <div className="welcome-text">
          <h2>Welcome back, {userName}!</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Active Career Path: <strong className="sketch-underline"><i className="fa-solid fa-compass" /> {activeRoadmap}</strong>
            <span className="badge badge-primary" style={{ marginLeft: '0.5rem', borderRadius: 'var(--paper-radius-pill)' }}>{durationLabel}</span>
          </p>
        </div>
        <div className="welcome-cta-group">
          <div className="sketch-arrow-left" aria-hidden="true">
            <svg width="42" height="36" viewBox="0 0 48 42" fill="none" style={{ display: 'block' }}>
              <path d="M 4 8 Q 20 6 36 16" stroke="#171717" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <path d="M 28 12 L 37 16 L 33 22" stroke="#171717" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <path d="M 6 36 Q 22 34 38 24" stroke="#171717" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <path d="M 33 18 L 39 23 L 30 28" stroke="#171717" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </div>
          <button className="btn btn-primary btn-sm btn-marker-blue" onClick={() => navigate('/learning')} title="Continue your learning journey">
            Continue Learning
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="metrics-grid">
        <div className="metric-card paper-fold">
          <div className="metric-header">
            <span>Roadmap Progress</span>
            <i className="fa-solid fa-chart-line" />
          </div>
          <div className="metric-value">{learningProgress}%</div>
          <div className="progress-bar-container">
            <div className="progress-bar-fill" style={{ width: `${learningProgress || 10}%` }} />
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>Time-based Personalized Path</div>
        </div>

        <div className="metric-card paper-fold">
          <div className="metric-header">
            <span>Verified Skills</span>
            <i className="fa-solid fa-code" />
          </div>
          <div className="metric-value">{skillsCount || 4}</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.8rem' }}>Saved in your profile</div>
        </div>

        <div className="metric-card paper-fold">
          <div className="metric-header">
            <span>Projects Completed</span>
            <i className="fa-solid fa-diagram-project" />
          </div>
          <div className="metric-value">{completedProjectsCount}</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.8rem' }}>
            {inProgressProjectsCount > 0 ? `${inProgressProjectsCount} in progress • ` : ''}Linked to resume &amp; portfolio
          </div>
        </div>

        <div className="metric-card paper-fold">
          <div className="metric-header">
            <span>Profile Completion</span>
            <i className="fa-solid fa-user-check" />
          </div>
          <div className="metric-value">{profileFields || 20}%</div>
          <div className="progress-bar-container">
            <div className="progress-bar-fill" style={{ width: `${profileFields || 20}%` }} />
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>Used to populate resumes</div>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <h3 className="quick-actions-title"><i className="fa-solid fa-pencil" style={{ fontSize: '1.1rem', color: 'var(--paper-ink)' }} /> Quick Actions</h3>
      <div className="quick-actions-grid">
        <button className="btn btn-secondary quick-action-primary" onClick={() => navigate('/profile')}>
          <i className="fa-solid fa-user-pen" /> Complete Profile
        </button>
        <button className="btn btn-secondary" onClick={() => navigate('/roadmaps')}>
          <i className="fa-solid fa-map" /> Explore Roadmaps
        </button>
        <button className="btn btn-secondary" onClick={() => navigate('/learning')}>
          <i className="fa-solid fa-list-check" /> Learning Planner
        </button>
        <button className="btn btn-secondary" onClick={() => navigate('/projects')}>
          <i className="fa-solid fa-rocket" /> Recommended Projects
        </button>
        <button className="btn btn-secondary" onClick={() => navigate('/resume')}>
          <i className="fa-solid fa-file-invoice" /> Build Resume
        </button>
        <button className="btn btn-secondary" onClick={() => navigate('/portfolio')}>
          <i className="fa-solid fa-laptop-code" /> Build Portfolio
        </button>
      </div>

      {/* Recommended Next Steps */}
      <div className="next-steps-panel card">
        <div className="next-steps-header">
          <span className="next-steps-title"><i className="fa-solid fa-compass" style={{ marginRight: '0.4rem' }} /> Recommended Next Steps</span>
          <span className="next-steps-exclamation">!</span>
        </div>
        <div className="next-steps-list">
          <div className="next-step-item">
            <div className="step-info">
              <span className="sketch-check-icon"><i className="fa-regular fa-square-check" style={{ fontSize: '1.35rem', color: 'var(--paper-ink)' }} /></span>
              <div>
                <strong>Complete your career profile details</strong>
                <div>Add education, skills, and projects so resume builder can auto-fill.</div>
              </div>
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/profile')}>Edit Profile</button>
          </div>

          <div className="next-step-item">
            <div className="step-info">
              <span className="sketch-check-icon"><i className="fa-regular fa-circle-dot" style={{ fontSize: '1.35rem', color: 'var(--paper-ink)' }} /></span>
              <div>
                <strong>Check next module on {activeRoadmap}</strong>
                <div>Complete tasks in Learning Planner to increase your roadmap progress.</div>
              </div>
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/learning')}>View Planner</button>
          </div>

          <div className="next-step-item">
            <div className="step-info">
              <span className="sketch-check-icon"><i className="fa-solid fa-circle" style={{ fontSize: '1.1rem', color: 'var(--paper-ink)', marginTop: '3px' }} /></span>
              <div>
                <strong>{nextProject ? `Next project: ${nextProject.title}` : 'Build a recommended project'}</strong>
                <div>{nextProject && nextProject.reasons?.length ? nextProject.reasons[0] : 'Complete matched projects to automatically add them to your portfolio.'}</div>
              </div>
            </div>
            <button
              className="btn btn-secondary btn-sm btn-hatched"
              data-roadmap-slug={activeSlug}
              onClick={() => navigate(activeSlug ? `/projects?roadmap=${encodeURIComponent(activeSlug)}` : '/projects')}
            >
              View Projects
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
