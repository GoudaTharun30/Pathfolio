import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { API } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useModal } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';
import ModernSelect from '../components/ModernSelect';

function ProjectDetailModal({ projectSlug, initialProject, currentUser, onUpdated, onNavigateRoadmap, onOpenSignIn }) {
  const { closeModal } = useModal();
  const { showToast } = useToast();

  const [project, setProject] = useState(initialProject);
  const [checklist, setChecklist] = useState(() => {
    const pr = initialProject?.progress || {};
    return Array.isArray(pr.checklist) && pr.checklist.length
      ? pr.checklist.map(x => ({ ...x }))
      : (initialProject?.developmentSteps || []).map(step => ({ step, done: false }));
  });
  const [githubUrl, setGithubUrl] = useState(initialProject?.progress?.githubUrl || '');
  const [liveUrl, setLiveUrl] = useState(initialProject?.progress?.liveUrl || '');
  const [demoUrl, setDemoUrl] = useState(initialProject?.progress?.demoUrl || '');
  const [reportUrl, setReportUrl] = useState(initialProject?.progress?.reportUrl || '');
  const [role, setRole] = useState(initialProject?.progress?.role || '');
  const [notes, setNotes] = useState(initialProject?.progress?.notes || '');
  const [modalError, setModalError] = useState('');

  const refreshProject = useCallback(async () => {
    try {
      const fresh = await API.request(`/projects/${encodeURIComponent(projectSlug)}`);
      if (fresh && fresh.slug) {
        const merged = { ...(initialProject || {}), ...fresh };
        setProject(merged);
        const pr = merged.progress || {};
        setChecklist(
          Array.isArray(pr.checklist) && pr.checklist.length
            ? pr.checklist.map(x => ({ ...x }))
            : (merged.developmentSteps || []).map(step => ({ step, done: false }))
        );
        setGithubUrl(pr.githubUrl || '');
        setLiveUrl(pr.liveUrl || '');
        setDemoUrl(pr.demoUrl || '');
        setReportUrl(pr.reportUrl || '');
        setRole(pr.role || '');
        setNotes(pr.notes || '');
      }
    } catch {
      // Fall back to initialProject
    }
  }, [initialProject, projectSlug]);

  useEffect(() => {
    refreshProject();
  }, [refreshProject]);

  if (!project) return null;

  const p = project;
  const badgeClass = p.difficulty === 'easy'
    ? 'project-badge-easy'
    : p.difficulty === 'medium'
    ? 'project-badge-medium'
    : 'project-badge-hard';

  const pr = p.progress || {};
  const status = pr.status || p.status || 'not_started';

  const collectPayload = (nextChecklist = checklist) => ({
    githubUrl: githubUrl.trim(),
    liveUrl: liveUrl.trim(),
    demoUrl: demoUrl.trim(),
    reportUrl: reportUrl.trim(),
    role: role.trim(),
    notes,
    checklist: nextChecklist
  });

  const handleChecklistToggle = async (idx, checked) => {
    const next = checklist.map((item, i) => (i === idx ? { ...item, done: checked } : item));
    setChecklist(next);
    if (currentUser) {
      try {
        await API.request(`/projects/${encodeURIComponent(p.slug)}/progress`, {
          method: 'PATCH',
          body: JSON.stringify({ checklist: next })
        });
      } catch {
        // Handled by API.request
      }
    }
  };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.85rem' }}>
        <div>
          <span className={`badge ${badgeClass}`} style={{ marginBottom: '0.3rem' }}>
            Order #{Number(p.recommendedOrder || 1)} • {p.difficulty}
          </span>
          {p.locked && p.lockHint && (
            <span className="badge" style={{ marginLeft: '0.4rem', color: 'var(--warning)' }}>
              <i className="fa-solid fa-lock" /> {p.lockHint}
            </span>
          )}
          <h2>{p.title}</h2>
        </div>
        <button type="button" className="btn btn-outline btn-sm" id="modal-close-btn" onClick={closeModal}>
          <i className="fa-solid fa-xmark" />
        </button>
      </div>

      <div style={{ maxHeight: '68vh', overflowY: 'auto', paddingRight: '0.5rem' }}>
        <div style={{ marginBottom: '1.25rem' }}>
          <h4 style={{ color: 'var(--text-main)', marginBottom: '0.4rem' }}>Project Overview</h4>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>{p.description}</p>
          {p.whyBuildIt && (
            <div style={{ backgroundColor: 'var(--bg-input)', borderLeft: '4px solid var(--primary)', padding: '0.85rem 1rem', borderRadius: '4px', marginBottom: '1rem' }}>
              <strong style={{ fontSize: '0.85rem', color: 'var(--primary)', display: 'block', marginBottom: '0.2rem' }}>
                <i className="fa-solid fa-lightbulb" /> Why Build This Project?
              </strong>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>{p.whyBuildIt}</div>
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
          <div className="card" style={{ backgroundColor: 'var(--bg-input)', padding: '1rem' }}>
            <strong style={{ fontSize: '0.82rem', color: 'var(--text-subtle)', display: 'block', marginBottom: '0.45rem' }}>TECHNOLOGIES &amp; TOOLS:</strong>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {Array.from(new Set([...(p.technologies || []), ...(p.tools || [])])).map((t, idx) => (
                <span key={`${t}-${idx}`} className="badge badge-primary">{t}</span>
              ))}
            </div>
          </div>
          <div className="card" style={{ backgroundColor: 'var(--bg-input)', padding: '1rem' }}>
            <strong style={{ fontSize: '0.82rem', color: 'var(--text-subtle)', display: 'block', marginBottom: '0.45rem' }}>DELIVERABLES:</strong>
            <ul style={{ paddingLeft: '1.1rem', fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
              {(p.deliverables || []).map((d, idx) => <li key={idx}>{d}</li>)}
            </ul>
          </div>
        </div>

        {(p.evaluationCriteria || []).length > 0 && (
          <div style={{ marginBottom: '1.25rem' }}>
            <h4 style={{ color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              <i className="fa-solid fa-clipboard-check" style={{ color: 'var(--success)' }} /> Evaluation Criteria
            </h4>
            <ul style={{ paddingLeft: '1.25rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              {p.evaluationCriteria.map((c, idx) => <li key={idx} style={{ marginBottom: '0.25rem' }}>{c}</li>)}
            </ul>
          </div>
        )}

        <div style={{ marginBottom: '1.25rem' }}>
          <h4 style={{ color: 'var(--text-main)', marginBottom: '0.65rem' }}>
            <i className="fa-solid fa-bars-staggered" style={{ color: 'var(--primary)' }} /> Interactive Development Checklist
          </h4>
          <div id="project-modal-checklist" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {checklist.map((item, idx) => (
              <label key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', background: 'var(--bg-input)', padding: '0.6rem 0.85rem', borderRadius: 'var(--radius-sm)', fontSize: '0.875rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  className="project-step-checkbox"
                  data-step-index={idx}
                  checked={Boolean(item.done)}
                  onChange={(e) => handleChecklistToggle(idx, e.target.checked)}
                  style={{ marginTop: '0.2rem', accentColor: 'var(--primary)' }}
                />
                <span style={{ color: 'var(--text-main)', textDecoration: item.done ? 'line-through' : 'none', opacity: item.done ? 0.7 : 1 }}>
                  {item.step}
                </span>
              </label>
            ))}
          </div>
        </div>

        {(p.extensions || []).length > 0 && (
          <div style={{ marginBottom: '1.25rem' }}>
            <h4 style={{ color: 'var(--text-main)', marginBottom: '0.45rem' }}>
              <i className="fa-solid fa-wand-magic-sparkles" style={{ color: 'var(--primary)' }} /> Stretch Ideas
            </h4>
            <ul style={{ paddingLeft: '1.25rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              {p.extensions.map((ex, idx) => <li key={idx}>{ex}</li>)}
            </ul>
          </div>
        )}

        {(p.resources || []).length > 0 && (
          <div style={{ marginBottom: '1.25rem' }}>
            <h4 style={{ color: 'var(--text-main)', marginBottom: '0.45rem' }}>
              <i className="fa-solid fa-book-open" style={{ color: 'var(--primary)' }} /> Reference Resources
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {p.resources.map((res, idx) => (
                <a key={idx} href={res.url} target="_blank" rel="noopener noreferrer" className="badge badge-primary" style={{ textDecoration: 'none' }}>
                  <i className="fa-solid fa-arrow-up-right-from-square" /> {res.title}
                </a>
              ))}
            </div>
          </div>
        )}

        {(p.relatedTopicIds || []).length > 0 && (
          <div style={{ marginBottom: '1.25rem' }}>
            <h4 style={{ color: 'var(--text-main)', marginBottom: '0.45rem' }}>
              <i className="fa-solid fa-route" style={{ color: 'var(--primary)' }} /> Related Roadmap Topics
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {p.relatedTopicIds.map(tid => (
                <button
                  key={tid}
                  type="button"
                  className="badge project-topic-chip"
                  data-roadmap-slug={p.roadmapSlug}
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    closeModal();
                    onNavigateRoadmap(p.roadmapSlug);
                  }}
                >
                  {tid}
                </button>
              ))}
            </div>
          </div>
        )}

        {currentUser ? (
          <div className="card" style={{ background: 'var(--bg-input)', padding: '1rem', marginBottom: '0.5rem' }}>
            <h4 style={{ marginBottom: '0.75rem' }}>Your Project Submission &amp; Notes</h4>
            {modalError && <div id="project-modal-error" style={{ color: 'var(--danger)', fontSize: '0.85rem', marginBottom: '0.65rem' }}>{modalError}</div>}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div>
                <label className="form-label">GitHub Repository URL (optional)</label>
                <input type="url" id="proj-modal-github" className="form-control" value={githubUrl} onChange={e => setGithubUrl(e.target.value)} placeholder="https://github.com/username/repo" />
              </div>
              <div>
                <label className="form-label">Live / Deployed URL (optional)</label>
                <input type="url" id="proj-modal-live" className="form-control" value={liveUrl} onChange={e => setLiveUrl(e.target.value)} placeholder="https://your-app.vercel.app" />
              </div>
              <div>
                <label className="form-label">Demo Video URL (optional)</label>
                <input type="url" id="proj-modal-demo" className="form-control" value={demoUrl} onChange={e => setDemoUrl(e.target.value)} placeholder="https://youtu.be/..." />
              </div>
              <div>
                <label className="form-label">Report / Docs URL (optional)</label>
                <input type="url" id="proj-modal-report" className="form-control" value={reportUrl} onChange={e => setReportUrl(e.target.value)} placeholder="https://drive.google.com/..." />
              </div>
            </div>
            <div style={{ marginBottom: '0.75rem' }}>
              <label className="form-label">Role</label>
              <input type="text" id="proj-modal-role" className="form-control" value={role} onChange={e => setRole(e.target.value)} placeholder="e.g. Developer, Structural Designer" />
            </div>
            <div>
              <label className="form-label">Implementation Notes</label>
              <textarea id="proj-modal-notes" className="form-control" style={{ minHeight: '70px' }} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Key design decisions, benchmarks, or test results..." />
            </div>
          </div>
        ) : (
          <div className="card" style={{ background: 'var(--bg-input)', padding: '1rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Sign in to track checklist progress, save links, and sync completed projects to your profile.</p>
            <button type="button" className="btn btn-primary btn-sm" id="proj-modal-signin-btn" onClick={() => { closeModal(); onOpenSignIn(); }}>
              Sign In
            </button>
          </div>
        )}
      </div>

      {currentUser && (
        <div style={{ marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.65rem', justifyContent: 'space-between' }}>
          {status === 'not_started' ? (
            <button
              type="button"
              className="btn btn-secondary"
              id="proj-start-btn"
              onClick={async () => {
                try {
                  await API.request(`/projects/${encodeURIComponent(p.slug)}/start`, { method: 'POST' });
                  showToast('Project started!');
                  await refreshProject();
                  await onUpdated();
                } catch (err) {
                  setModalError(err.message);
                }
              }}
            >
              <i className="fa-solid fa-play" /> Start Project
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-secondary"
              id="proj-save-progress-btn"
              onClick={async () => {
                try {
                  await API.request(`/projects/${encodeURIComponent(p.slug)}/progress`, {
                    method: 'PATCH',
                    body: JSON.stringify(collectPayload())
                  });
                  showToast('Project progress saved.');
                  await onUpdated();
                } catch (err) {
                  setModalError(err.message);
                }
              }}
            >
              <i className="fa-solid fa-floppy-disk" /> Save Progress
            </button>
          )}
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            {status === 'completed' && (
              <button
                type="button"
                className="btn btn-outline"
                id="proj-reopen-btn"
                onClick={async () => {
                  try {
                    const res = await API.request(`/projects/${encodeURIComponent(p.slug)}/reopen`, { method: 'POST' });
                    closeModal();
                    showToast(res.message);
                    await onUpdated();
                  } catch (err) {
                    setModalError(err.message);
                  }
                }}
              >
                <i className="fa-solid fa-rotate-left" /> Reopen
              </button>
            )}
            <button
              type="button"
              className="btn btn-primary"
              id="proj-complete-btn"
              onClick={async () => {
                try {
                  const res = await API.request(`/projects/${encodeURIComponent(p.slug)}/complete`, {
                    method: 'POST',
                    body: JSON.stringify(collectPayload())
                  });
                  closeModal();
                  showToast(res.message);
                  await onUpdated();
                } catch (err) {
                  setModalError(err.message);
                }
              }}
            >
              <i className="fa-solid fa-check-circle" /> {status === 'completed' ? 'Update & Sync to Profile' : 'Mark Completed & Sync to Profile'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default function ProjectsPage() {
  const { currentUser } = useAuth();
  const { openModal } = useModal();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [loading, setLoading] = useState(true);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [loadError, setLoadError] = useState(null);
  const [roadmaps, setRoadmaps] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState('Any');
  const [selectedRoadmap, setSelectedRoadmap] = useState(null);
  const [projects, setProjects] = useState([]);

  const fetchRecommendedForRoadmap = useCallback(async (slug) => {
    const res = await API.request(`/projects/recommended?roadmapSlug=${encodeURIComponent(slug)}&include=bonus`);
    setProjects(Array.isArray(res?.projects) ? res.projects : []);
  }, []);

  const loadInitial = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const rmList = await API.request('/roadmaps?view=summary');
      setRoadmaps(rmList);

      const requestedSlug = searchParams.get('roadmap');
      let activeProfileSlug = null;
      if (!requestedSlug && currentUser && API.getToken()) {
        try {
          const prof = await API.request('/profile');
          activeProfileSlug = prof?.activeRoadmapId || null;
        } catch {
          // Optional
        }
      }

      const targetSlug = requestedSlug || activeProfileSlug || rmList[0]?.slug;
      const targetRm = rmList.find(r => r.slug === targetSlug) || rmList[0] || null;
      setSelectedRoadmap(targetRm);

      if (targetRm) {
        await fetchRecommendedForRoadmap(targetRm.slug);
      } else {
        setProjects([]);
      }
      setLoading(false);
    } catch (err) {
      setLoadError(err?.message || 'Failed to load project recommendations.');
      setLoading(false);
    }
  }, [currentUser, fetchRecommendedForRoadmap, searchParams]);

  useEffect(() => {
    loadInitial();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleRoadmapChange = async (slug) => {
    const rm = roadmaps.find(r => r.slug === slug) || { slug, title: slug };
    setSelectedRoadmap(rm);
    setSearchParams({ roadmap: slug });
    setLoadingProjects(true);
    try {
      await fetchRecommendedForRoadmap(slug);
    } catch {
      setProjects([]);
    } finally {
      setLoadingProjects(false);
    }
  };

  const openProjectModal = (slug) => {
    const initial = projects.find(item => item.slug === slug);
    openModal(
      <ProjectDetailModal
        projectSlug={slug}
        initialProject={initial}
        currentUser={currentUser}
        onUpdated={() => selectedRoadmap && fetchRecommendedForRoadmap(selectedRoadmap.slug)}
        onNavigateRoadmap={(rSlug) => navigate(`/roadmaps/${encodeURIComponent(rSlug)}`)}
        onOpenSignIn={() => navigate('/login')}
      />
    );
  };

  if (loading) {
    return (
      <div className="view-loader" role="status" aria-live="polite">
        <div className="view-loader-spinner" aria-hidden="true" />
        <span>Loading page...</span>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="card view-error-card">
        <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: '2.5rem', color: 'var(--warning)', marginBottom: '0.75rem' }} />
        <h3 style={{ marginBottom: '0.5rem' }}>Could not load projects</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>{loadError}</p>
        <button type="button" className="btn btn-primary" id="projects-retry-btn" onClick={loadInitial}>
          <i className="fa-solid fa-rotate-right" /> Retry
        </button>
      </div>
    );
  }

  const branches = Array.from(new Set(roadmaps.flatMap(r => r.branches || []))).sort();
  const filteredRoadmaps = selectedBranch === 'Any'
    ? roadmaps
    : roadmaps.filter(r => (r.branches || []).includes(selectedBranch));

  const coreProjects = projects.filter(p => (p.recommendedOrder || 1) <= 5);
  const completedCount = coreProjects.filter(p => p.status === 'completed').length;
  const inProgressCount = coreProjects.filter(p => p.status === 'in_progress').length;
  const totalCore = coreProjects.length || 5;
  const progressPct = Math.round((completedCount / totalCore) * 100);
  const nextUpProject = projects.find(p => p.nextUp) || null;

  const bonus = projects.filter(p => (p.recommendedOrder || 1) > 5);
  const easyProjects = coreProjects.filter(p => p.difficulty === 'easy');
  const mediumProjects = coreProjects.filter(p => p.difficulty === 'medium');
  const hardProjects = coreProjects.filter(p => p.difficulty === 'hard');

  const renderProjectCard = (p, difficultyType) => {
    const badgeClass = difficultyType === 'easy'
      ? 'project-badge-easy'
      : difficultyType === 'medium'
      ? 'project-badge-medium'
      : 'project-badge-hard';
    const cardExtraClass = difficultyType === 'hard' ? ' project-card--hard' : '';

    const actionLabel = p.status === 'completed'
      ? 'Completed ✓'
      : p.status === 'in_progress'
      ? 'Continue'
      : 'View Project Details';

    const actionBtnClass = p.status === 'completed'
      ? 'btn btn-secondary btn-block btn-sm project-open-btn'
      : p.status === 'in_progress'
      ? 'btn btn-primary btn-block btn-sm project-open-btn'
      : 'btn btn-outline btn-block btn-sm project-open-btn';

    return (
      <div key={p.slug} className={`feature-card project-card${cardExtraClass}`} data-project-slug={p.slug}>
        <div className="project-card-meta">
          <span className={`badge ${badgeClass}`}>#{Number(p.recommendedOrder || 1)} • {p.difficulty}</span>
          {p.status === 'completed' ? (
            <span className="badge badge-success"><i className="fa-solid fa-check" /> Completed</span>
          ) : p.status === 'in_progress' ? (
            <span className="badge badge-primary"><i className="fa-solid fa-spinner" /> In Progress</span>
          ) : (
            <span className="badge">Not Started</span>
          )}
        </div>

        <h3 className="project-card-title">{p.title}</h3>
        <p className="project-card-desc">{p.description}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.75rem' }}>
          <span className="badge"><i className="fa-solid fa-clock" /> {p.estimatedTime || '1-2 weeks'}</span>
          {p.estimatedCost && <span className="badge"><i className="fa-solid fa-tag" /> {p.estimatedCost}</span>}
          {p.locked && p.lockHint && (
            <span className="badge" style={{ color: 'var(--warning)' }}><i className="fa-solid fa-lock" /> {p.lockHint}</span>
          )}
        </div>

        {(p.reasons || []).length > 0 && (
          <div style={{ fontSize: '0.76rem', color: 'var(--success)', marginBottom: '0.75rem' }}>
            <i className="fa-solid fa-sparkles" /> {p.reasons[0]}
          </div>
        )}

        <div className="project-card-tech">
          <strong className="project-card-tech-label">TOOLS &amp; TECHNOLOGIES:</strong>
          <div className="project-card-tech-list">
            {(p.technologies || []).slice(0, 5).map((t, idx) => <span key={`${t}-${idx}`} className="badge">{t}</span>)}
          </div>
        </div>

        <div className="project-card-value">
          <span>Resume: <strong style={{ color: 'var(--success)' }}>{p.resumeValue || 'High'}</strong></span>
          <span>Portfolio: <strong style={{ color: 'var(--primary)' }}>{p.portfolioValue || 'High'}</strong></span>
        </div>

        <div className="project-card-actions">
          <button type="button" className={actionBtnClass} data-project-slug={p.slug} onClick={() => openProjectModal(p.slug)}>
            <i className="fa-solid fa-circle-info" /> {actionLabel}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      <div style={{ marginBottom: '1.75rem' }}>
        <h2>Project Recommendations</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Personalized engineering projects matched to your profile skills, learning progress, and career roadmap.</p>
      </div>

      {/* Filter & Roadmap Selector Card */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', alignItems: 'end' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label"><i className="fa-solid fa-graduation-cap" style={{ color: 'var(--primary)' }} /> Filter by Branch</label>
            <ModernSelect
              id="project-branch-filter"
              value={selectedBranch}
              label="Options"
              options={[
                { value: 'Any', label: 'All Branches' },
                ...branches.map(b => ({ value: b, label: b }))
              ]}
              onChange={(val) => {
                setSelectedBranch(val);
                const nextFiltered = val === 'Any' ? roadmaps : roadmaps.filter(r => (r.branches || []).includes(val));
                if (nextFiltered.length && !nextFiltered.some(r => r.slug === selectedRoadmap?.slug)) {
                  handleRoadmapChange(nextFiltered[0].slug);
                }
              }}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label"><i className="fa-solid fa-compass" style={{ color: 'var(--primary)' }} /> Select a Career Roadmap</label>
            <ModernSelect
              id="project-roadmap-selector"
              value={selectedRoadmap?.slug || ''}
              label="Career Roadmaps"
              options={filteredRoadmaps.map(r => ({
                value: r.slug,
                label: `${r.title} (${(r.branches || []).join(', ')})`
              }))}
              onChange={handleRoadmapChange}
            />
          </div>
        </div>
      </div>

      {/* Progress Summary Strip */}
      {selectedRoadmap && (
        <div className="card" style={{ marginBottom: '1.5rem', borderColor: 'var(--primary)', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08), transparent)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '0.85rem' }}>
            <div>
              <span className="badge badge-primary">{selectedRoadmap.category || 'Career Path'}</span>
              <span className="badge badge-success" style={{ marginLeft: '0.4rem' }}>
                <i className="fa-solid fa-graduation-cap" /> {(selectedRoadmap.branches || []).join(' • ')}
              </span>
              <h3 style={{ fontSize: '1.35rem', marginTop: '0.35rem' }}>{selectedRoadmap.title}</h3>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="badge badge-success"><i className="fa-solid fa-check" /> {completedCount} / {totalCore} Completed</span>
              {inProgressCount > 0 && <span className="badge badge-primary"><i className="fa-solid fa-spinner" /> {inProgressCount} In Progress</span>}
            </div>
          </div>
          <div className="progress-bar-container" style={{ height: '10px', marginBottom: '0.65rem' }}>
            <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0 }}>{selectedRoadmap.description || ''}</p>
        </div>
      )}

      {/* Next Up Recommendation Card */}
      {nextUpProject && (
        <div className="card" style={{ marginBottom: '2rem', borderLeft: '4px solid var(--primary)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{ flex: 1, minWidth: '240px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
                <span className="badge badge-primary"><i className="fa-solid fa-bolt" /> Next Up For You</span>
                <span className="badge">#{Number(nextUpProject.recommendedOrder || 1)} • {nextUpProject.difficulty}</span>
                <span className="badge"><i className="fa-regular fa-clock" /> {nextUpProject.estimatedTime || '1-2 weeks'}</span>
                {nextUpProject.estimatedCost && <span className="badge"><i className="fa-solid fa-tag" /> {nextUpProject.estimatedCost}</span>}
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.4rem' }}>{nextUpProject.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.65rem' }}>{nextUpProject.description}</p>
              {(nextUpProject.reasons || []).length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {nextUpProject.reasons.map((rs, idx) => (
                    <span key={idx} className="badge badge-success"><i className="fa-solid fa-sparkles" /> {rs}</span>
                  ))}
                </div>
              )}
            </div>
            <div>
              <button
                type="button"
                className="btn btn-primary btn-sm project-open-btn"
                data-project-slug={nextUpProject.slug}
                onClick={() => openProjectModal(nextUpProject.slug)}
              >
                <i className="fa-solid fa-play" /> {nextUpProject.status === 'in_progress' ? 'Continue Project' : 'Open Project'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Categorized Project Grid */}
      <div id="projects-list-container">
        {loadingProjects ? (
          <div className="card" style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)' }}>
            <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '0.75rem' }} />
            <p>Loading projects for <strong>{selectedRoadmap?.title}</strong>...</p>
          </div>
        ) : !projects.length ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            <i className="fa-solid fa-folder-open" style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-subtle)' }} />
            <h3>No projects found for this roadmap</h3>
            <p>Try selecting another career roadmap above.</p>
          </div>
        ) : (
          <>
            {easyProjects.length > 0 && (
              <div style={{ marginBottom: '2.5rem' }}>
                <h3 className="project-section-heading project-section-heading--easy">
                  <i className="fa-solid fa-seedling" /> EASY — Practice Projects ({easyProjects.length})
                  <span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--text-muted)' }}> (Core Concept Practice)</span>
                </h3>
                <div className="features-grid">{easyProjects.map(p => renderProjectCard(p, 'easy'))}</div>
              </div>
            )}

            {mediumProjects.length > 0 && (
              <div style={{ marginBottom: '2.5rem' }}>
                <h3 className="project-section-heading project-section-heading--medium">
                  <i className="fa-solid fa-layer-group" /> MEDIUM — Skill-Building Projects ({mediumProjects.length})
                  <span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--text-muted)' }}> (Resume-Worthy Applications)</span>
                </h3>
                <div className="features-grid">{mediumProjects.map(p => renderProjectCard(p, 'medium'))}</div>
              </div>
            )}

            {hardProjects.length > 0 && (
              <div style={{ marginBottom: '2rem' }}>
                <h3 className="project-section-heading project-section-heading--hard">
                  <i className="fa-solid fa-trophy" /> HARD — Portfolio-Level Projects ({hardProjects.length})
                  <span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--text-muted)' }}> (Standout Technical Capability)</span>
                </h3>
                <div className="features-grid">{hardProjects.map(p => renderProjectCard(p, 'hard'))}</div>
              </div>
            )}

            {bonus.length > 0 && (
              <details style={{ marginTop: '1.5rem' }}>
                <summary style={{ cursor: 'pointer', fontWeight: 600, color: 'var(--text-main)', marginBottom: '1rem' }}>
                  <i className="fa-solid fa-lightbulb" style={{ color: 'var(--warning)' }} /> More Project Ideas ({bonus.length})
                </summary>
                <div className="features-grid">{bonus.map(p => renderProjectCard(p, p.difficulty || 'medium'))}</div>
              </details>
            )}
          </>
        )}
      </div>
    </>
  );
}
