import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { API } from '../services/api';
import { useModal } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';
import { safeUrl } from '../utils/escapeHtml';
import CareerTrail from '../components/CareerTrail';
import PersonalizeModal from '../components/PersonalizeModal';

export default function RoadmapDetailPage() {
  const { slug: routeSlug } = useParams();
  const slug = routeSlug || 'frontend-developer';
  const navigate = useNavigate();
  const { openModal, closeModal } = useModal();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [activeUserPath, setActiveUserPath] = useState(null);
  const [completedSet, setCompletedSet] = useState(() => new Set());

  const trailScrollLeftRef = useRef(0);
  const pendingWindowScrollYRef = useRef(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setNotFound(false);
    setError(null);
    try {
      const rm = await API.request(`/roadmaps/${encodeURIComponent(slug)}`);
      let foundPath = null;
      const doneSet = new Set();
      try {
        const paths = await API.request('/learning-plan/paths');
        if (Array.isArray(paths) && paths.length) {
          foundPath =
            paths.find(p => p.roadmapSlug === slug && p.isActive) ||
            paths.find(p => p.roadmapSlug === slug) ||
            null;
          if (foundPath?.weeks) {
            foundPath.weeks.forEach(w => {
              (w.topics || []).forEach(t => {
                if (t.completed || t.isCompleted) doneSet.add(t.topicId);
              });
            });
          }
        }
      } catch {
        foundPath = null;
      }

      setRoadmap(rm);
      setActiveUserPath(foundPath);
      setCompletedSet(doneSet);
      setLoading(false);
    } catch (err) {
      if (err && err.status === 404) {
        setNotFound(true);
      } else {
        setError(err);
      }
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    trailScrollLeftRef.current = 0;
    loadData();
  }, [loadData]);

  useEffect(() => {
    if (!loading && pendingWindowScrollYRef.current !== null) {
      const y = pendingWindowScrollYRef.current;
      pendingWindowScrollYRef.current = null;
      window.scrollTo({ top: y, behavior: 'auto' });
      requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'auto' }));
    }
  }, [loading, roadmap, completedSet]);

  const { topicMap, allTopics, totalHours } = useMemo(() => {
    const map = new Map();
    const list = [];
    let hrs = 0;
    (roadmap?.levels || []).forEach(lvl => {
      (lvl.topics || []).forEach(top => {
        const enriched = { ...top, levelTitle: lvl.title, levelNum: lvl.level };
        map.set(top.id, enriched);
        list.push(enriched);
        hrs += Number(top.estimatedHours) || 0;
      });
    });
    return { topicMap: map, allTopics: list, totalHours: hrs };
  }, [roadmap]);

  const toggleTopicCompletion = useCallback(async (topicId) => {
    pendingWindowScrollYRef.current = window.scrollY;
    closeModal();
    try {
      if (activeUserPath) {
        const res = await API.request(`/learning-plan/paths/${encodeURIComponent(activeUserPath._id)}/topic-toggle`, {
          method: 'PATCH',
          body: JSON.stringify({ topicId })
        });
        showToast(res.message);
      } else {
        const genRes = await API.request('/learning-plan/generate', {
          method: 'POST',
          body: JSON.stringify({
            roadmapSlug: roadmap.slug,
            durationLabel: '3 Months',
            durationWeeks: 12,
            dailyHoursLabel: '2 hours/day',
            hoursPerWeek: 14
          })
        });
        const res = await API.request(`/learning-plan/paths/${encodeURIComponent(genRes.path._id)}/topic-toggle`, {
          method: 'PATCH',
          body: JSON.stringify({ topicId })
        });
        showToast(res.message);
      }
      await loadData();
    } catch {
      pendingWindowScrollYRef.current = null;
    }
  }, [activeUserPath, closeModal, loadData, roadmap, showToast]);

  const openTopicModal = useCallback((topicId) => {
    const top = topicMap.get(topicId);
    if (!top) return;
    const isCompleted = completedSet.has(top.id);

    openModal(
      <>
        <div className="topic-modal-header">
          <div>
            <span className={`badge ${top.importance === 'essential' ? 'badge-primary' : 'badge-success'} topic-modal-badge-top`}>
              {top.importance} Module
            </span>
            <h2>{top.title}</h2>
          </div>
          <button className="btn btn-outline btn-sm" onClick={closeModal} aria-label="Close modal">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div className="topic-modal-body">
          <p className="topic-modal-desc">{top.description}</p>
          {top.whyItMatters && (
            <div className="topic-modal-why">
              <strong>Why it matters:</strong> {top.whyItMatters}
            </div>
          )}

          <div className="topic-modal-meta-grid">
            <div className="topic-modal-meta-card">
              <span className="topic-modal-meta-label">ESTIMATED TIME</span>
              <strong className="topic-modal-meta-val topic-modal-meta-val--primary">
                <i className="fa-solid fa-clock" /> ~{Number(top.estimatedHours) || 4} Hours
              </strong>
            </div>
            <div className="topic-modal-meta-card">
              <span className="topic-modal-meta-label">DIFFICULTY</span>
              <strong className="topic-modal-meta-val topic-modal-meta-val--success">
                <i className="fa-solid fa-chart-line" /> {top.difficulty || 'beginner'}
              </strong>
            </div>
          </div>

          {(top.prerequisites || []).length > 0 && (
            <div className="topic-modal-section">
              <strong className="topic-modal-section-label">PREREQUISITES (CLICK TO INSPECT):</strong>
              <div className="topic-modal-chips">
                {top.prerequisites.map(pid => {
                  const pTopic = topicMap.get(pid);
                  const pLabel = pTopic ? pTopic.title : pid;
                  const pDone = completedSet.has(pid);
                  return (
                    <button
                      key={pid}
                      type="button"
                      className={`badge ${pDone ? 'badge-success' : 'badge-warning'} topic-modal-prereq-chip`}
                      data-prereq-topic-id={pid}
                      onClick={() => openTopicModal(pid)}
                    >
                      <i className={`fa-solid ${pDone ? 'fa-check' : 'fa-arrow-up-right-from-square'}`} /> {pLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {(top.skills || []).length > 0 && (
            <div className="topic-modal-section">
              <strong className="topic-modal-section-label">SKILLS GAINED:</strong>
              <div className="topic-modal-chips">
                {top.skills.map((sk, idx) => <span key={`${sk}-${idx}`} className="badge">{sk}</span>)}
              </div>
            </div>
          )}

          {(top.concepts || []).length > 0 && (
            <>
              <h4 className="topic-modal-heading"><i className="fa-solid fa-list-check" style={{ color: 'var(--primary)' }} /> Key Concepts</h4>
              <ul className="topic-modal-list">
                {top.concepts.map((c, idx) => <li key={idx}>{c}</li>)}
              </ul>
            </>
          )}

          {(top.practiceIdeas || []).length > 0 && (
            <>
              <h4 className="topic-modal-heading"><i className="fa-solid fa-flask" style={{ color: 'var(--success)' }} /> Practice Ideas</h4>
              <ul className="topic-modal-list">
                {top.practiceIdeas.map((p, idx) => <li key={idx}>{p}</li>)}
              </ul>
            </>
          )}

          {(top.resources || []).length > 0 && (
            <>
              <h4 className="topic-modal-heading"><i className="fa-solid fa-book-open" style={{ color: 'var(--primary)' }} /> Study Resources</h4>
              <div className="topic-modal-resources">
                {top.resources.map((res, idx) => (
                  <div key={idx} className="topic-modal-resource-row">
                    <div>
                      <strong className="topic-modal-resource-title">{res.title}</strong>
                      <span className="badge badge-primary topic-modal-resource-type">{res.type}</span>
                    </div>
                    <a href={safeUrl(res.url)} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                      Open <i className="fa-solid fa-arrow-up-right-from-square" />
                    </a>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="topic-modal-actions">
          <button
            id="toggle-topic-complete-btn"
            className={`btn ${isCompleted ? 'btn-secondary' : 'btn-primary'} btn-block btn-lg`}
            data-topic-id={top.id}
            data-roadmap-slug={roadmap.slug}
            onClick={() => toggleTopicCompletion(top.id)}
          >
            <i className={`fa-solid ${isCompleted ? 'fa-xmark' : 'fa-check'}`} /> {isCompleted ? 'Mark as Incomplete' : 'Mark as Complete'}
          </button>
        </div>
      </>
    );
  }, [closeModal, completedSet, openModal, roadmap, toggleTopicCompletion, topicMap]);

  const openInterviewModal = useCallback(() => {
    if (!roadmap) return;
    openModal(
      <>
        <div className="topic-modal-header">
          <div>
            <span className="badge badge-warning topic-modal-badge-top">Career Readiness</span>
            <h2>{roadmap.title} Interview Preparation</h2>
          </div>
          <button className="btn btn-outline btn-sm" onClick={closeModal} aria-label="Close modal">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div className="topic-modal-body">
          <h4 className="topic-modal-heading"><i className="fa-solid fa-circle-question" style={{ color: 'var(--warning)' }} /> Core Interview Focus Questions</h4>
          <ul className="topic-modal-list">
            {(roadmap.interviewPreparation || []).map((q, idx) => <li key={idx}>{q}</li>)}
          </ul>

          <h4 className="topic-modal-heading"><i className="fa-solid fa-book-open" style={{ color: 'var(--primary)' }} /> Recommended Study Resources</h4>
          <div className="topic-modal-resources">
            {(roadmap.recommendedResources || []).map((r, idx) => (
              <div key={idx} className="topic-modal-resource-row">
                <div>
                  <strong className="topic-modal-resource-title">{r.title}</strong>
                  <span className="badge badge-primary topic-modal-resource-type">{r.type}</span>
                </div>
                <a href={safeUrl(r.url)} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                  Explore <i className="fa-solid fa-arrow-up-right-from-square" />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="topic-modal-actions topic-modal-actions--bordered">
          <button
            className="btn btn-primary btn-block btn-lg"
            onClick={() => {
              closeModal();
              navigate('/resume');
            }}
          >
            <i className="fa-solid fa-file-invoice" /> Build Resume with Verified Skills
          </button>
        </div>
      </>
    );
  }, [closeModal, navigate, openModal, roadmap]);

  if (loading) {
    return (
      <div className="view-loader" role="status" aria-live="polite">
        <div className="view-loader-spinner" aria-hidden="true" />
        <span>Loading page...</span>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
        <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: '3rem', color: 'var(--warning)', marginBottom: '1rem' }} />
        <h2>Roadmap Not Found</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>The career roadmap you are looking for does not exist or has been moved.</p>
        <button className="btn btn-primary" onClick={() => navigate('/roadmaps')}>
          <i className="fa-solid fa-arrow-left" /> Back to Roadmaps
        </button>
      </div>
    );
  }

  if (error || !roadmap) {
    return (
      <div className="card view-error-card">
        <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: '2.5rem', color: 'var(--warning)', marginBottom: '0.75rem' }} />
        <h3 style={{ marginBottom: '0.5rem' }}>Something went wrong</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>{error?.message || 'Failed to load this page.'}</p>
        <button type="button" className="btn btn-primary" onClick={loadData}>
          <i className="fa-solid fa-rotate-right" /> Retry
        </button>
      </div>
    );
  }

  const totalTopicsCount = allTopics.length;
  const completedCount = allTopics.filter(t => completedSet.has(t.id)).length;
  const progressPercent = totalTopicsCount > 0 ? Math.round((completedCount / totalTopicsCount) * 100) : 0;
  const estWeeksAt10h = Math.max(1, Math.round(totalHours / 10));
  const ci = roadmap.careerInfo || {};

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <button className="btn btn-outline btn-sm" onClick={() => navigate('/roadmaps')}>
          <i className="fa-solid fa-arrow-left" /> Back to Career Roadmaps
        </button>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            className="btn btn-secondary btn-sm"
            data-roadmap-slug={roadmap.slug}
            onClick={() => navigate(`/projects?roadmap=${encodeURIComponent(roadmap.slug)}`)}
          >
            <i className="fa-solid fa-folder-open" /> View Recommended Projects
          </button>
          <button
            className="btn btn-primary btn-sm"
            data-roadmap-slug={roadmap.slug}
            onClick={() => openModal(<PersonalizeModal roadmap={roadmap} />)}
          >
            <i className="fa-solid fa-wand-magic-sparkles" /> Start Personalized Learning Path
          </button>
        </div>
      </div>

      {/* Roadmap Header Banner Card */}
      <div className="card" style={{ marginBottom: '1.75rem', borderColor: 'var(--primary)', background: 'linear-gradient(135deg, var(--primary-light), var(--bg-card))' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ flex: 1, minWidth: '260px' }}>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
              <span className="badge badge-primary">{roadmap.category}</span>
              <span className="badge badge-success"><i className="fa-solid fa-graduation-cap" /> Suitable: {(roadmap.branches || []).join(' • ')}</span>
              <span className="badge badge-secondary"><i className="fa-solid fa-clock" /> ~{totalHours} h · ~{estWeeksAt10h} weeks at 10 h/week</span>
            </div>
            <h1 style={{ fontSize: '1.8rem', marginBottom: '0.35rem' }}>{roadmap.title}</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '820px' }}>{roadmap.description}</p>
          </div>

          <div style={{ background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem 1.25rem', minWidth: '240px', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              <span>Your Roadmap Progress</span>
              <span style={{ color: 'var(--primary)' }}>{progressPercent}%</span>
            </div>
            <div className="progress-bar-container" style={{ height: '10px', marginBottom: '0.4rem' }}>
              <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {completedCount} of {totalTopicsCount} Skills Completed
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '0.85rem', marginTop: '0.5rem' }}>
          <strong style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>KEY SKILLS:</strong>
          {(roadmap.requiredSkills || []).map((sk, idx) => <span key={`${sk}-${idx}`} className="badge">{sk}</span>)}
        </div>
      </div>

      {/* Career Info Panel */}
      {(ci.jobRoles?.length || ci.entryRoute || ci.futureOutlook) && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}><i className="fa-solid fa-briefcase" style={{ color: 'var(--primary)' }} /> Career Outlook &amp; Industry Reality</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ background: 'var(--bg-input)', padding: '0.9rem', borderRadius: 'var(--radius-md)' }}>
              <strong style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', display: 'block', marginBottom: '0.4rem' }}>JOB ROLES</strong>
              <ul style={{ paddingLeft: '1.1rem', margin: 0, fontSize: '0.88rem', color: 'var(--text-main)' }}>
                {(ci.jobRoles || []).map((r, idx) => <li key={idx}>{r}</li>)}
              </ul>
            </div>
            <div style={{ background: 'var(--bg-input)', padding: '0.9rem', borderRadius: 'var(--radius-md)' }}>
              <strong style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', display: 'block', marginBottom: '0.4rem' }}>CERTIFICATIONS</strong>
              <ul style={{ paddingLeft: '1.1rem', margin: 0, fontSize: '0.88rem', color: 'var(--text-main)' }}>
                {(ci.certifications || []).map((c, idx) => <li key={idx}>{c}</li>)}
              </ul>
            </div>
            <div style={{ background: 'var(--bg-input)', padding: '0.9rem', borderRadius: 'var(--radius-md)' }}>
              <strong style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', display: 'block', marginBottom: '0.4rem' }}>TYPICAL EMPLOYERS</strong>
              <ul style={{ paddingLeft: '1.1rem', margin: 0, fontSize: '0.88rem', color: 'var(--text-main)' }}>
                {(ci.typicalEmployers || []).map((emp, idx) => <li key={idx}>{emp}</li>)}
              </ul>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
            {ci.entryRoute && <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-main)' }}>Fresher Entry Route:</strong> {ci.entryRoute}</div>}
            {ci.futureOutlook && <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-main)' }}>Future Outlook:</strong> {ci.futureOutlook}</div>}
          </div>
        </div>
      )}

      {/* Main Visual Winding Route Map Container */}
      <div className="card" id="roadmap-route-container" style={{ position: 'relative', padding: '1.75rem 1.25rem', overflow: 'hidden', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
        <div className="roadmap-journey-header" style={{ marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: '1.4rem', color: 'var(--text-main)', marginBottom: '0.3rem' }}>
            <i className="fa-solid fa-route" style={{ color: 'var(--primary)' }} /> Interactive Career Learning Journey
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Scroll, drag, or use the mini-map to travel from Start Journey to Career Ready. Click any topic note to inspect concepts, resources, and prerequisites.
          </p>
        </div>

        <CareerTrail
          roadmap={roadmap}
          completedSet={completedSet}
          topicMap={topicMap}
          scrollLeftRef={trailScrollLeftRef}
          onOpenTopic={openTopicModal}
          onOpenInterview={openInterviewModal}
          onNavigateProjects={(projSlug) => navigate(`/projects?roadmap=${encodeURIComponent(projSlug)}`)}
          onNavigateResume={() => navigate('/resume')}
        />
      </div>
    </>
  );
}
