import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API } from '../services/api';
import { useModal } from '../context/ModalContext';
import ModernSelect from '../components/ModernSelect';
import PersonalizeModal from '../components/PersonalizeModal';
import CareerFinderModal from '../components/CareerFinderModal';

export default function RoadmapsPage() {
  const { openModal } = useModal();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [meta, setMeta] = useState(null);
  const [roadmaps, setRoadmaps] = useState([]);
  const [allSummaries, setAllSummaries] = useState([]);
  const [recommendedMap, setRecommendedMap] = useState(() => new Map());
  const [profileSkills, setProfileSkills] = useState([]);
  const [profileBranch, setProfileBranch] = useState(null);

  const [branchFilter, setBranchFilter] = useState('Any');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQ, setSearchQ] = useState('');
  const [sortBy, setSortBy] = useState('');

  const debounceRef = useRef(null);

  const fetchFiltered = useCallback(async (b, c, q, s) => {
    const params = new URLSearchParams({ view: 'summary' });
    if (b && b !== 'Any') params.set('branch', b);
    if (c && c !== 'All') params.set('category', c);
    if (q.trim()) params.set('q', q.trim());
    if (s) params.set('sort', s);
    try {
      const list = await API.request('/roadmaps?' + params.toString());
      setRoadmaps(list);
    } catch {
      setRoadmaps([]);
    }
  }, []);

  const loadInitial = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const metaRes = await API.request('/roadmaps/meta');
      setMeta(metaRes);

      const recMap = new Map();
      let profBranch = null;
      let profSkills = [];

      const token = localStorage.getItem('pathfolio_token') || localStorage.getItem('token');
      if (token) {
        try {
          const recRes = await API.request('/roadmaps/recommended');
          if (recRes?.profileBranch) profBranch = recRes.profileBranch;
          (recRes?.recommendations || []).forEach(r => recMap.set(r.slug, r.reasons || []));
        } catch {
          // Optional
        }
        try {
          const prof = await API.request('/profile');
          if (Array.isArray(prof?.skills)) profSkills = prof.skills;
        } catch {
          // Optional
        }
      }

      setRecommendedMap(recMap);
      setProfileBranch(profBranch);
      setProfileSkills(profSkills);
      if (profBranch) setBranchFilter(profBranch);

      const initialQuery = profBranch ? `?view=summary&branch=${encodeURIComponent(profBranch)}` : '?view=summary';
      const initialList = await API.request('/roadmaps' + initialQuery);
      setRoadmaps(initialList);

      if (profBranch) {
        try {
          const all = await API.request('/roadmaps?view=summary');
          setAllSummaries(all);
        } catch {
          setAllSummaries(initialList);
        }
      } else {
        setAllSummaries(initialList);
      }

      setLoading(false);
    } catch (err) {
      setError(err);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadInitial();
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [loadInitial]);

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
        <button type="button" className="btn btn-primary" onClick={loadInitial}>
          <i className="fa-solid fa-rotate-right" /> Retry
        </button>
      </div>
    );
  }

  const branchOptions = [
    { value: 'Any', label: 'Any Branch / All' },
    ...(meta?.branches || []).map(b => ({ value: b, label: meta?.branchLabels?.[b] || b }))
  ];

  const categoryOptions = [
    { value: 'All', label: 'All Categories' },
    ...(meta?.categories || []).map(c => ({ value: c, label: c }))
  ];

  const sortOptions = [
    { value: '', label: 'Recommended / Category' },
    { value: 'title', label: 'Title (A–Z)' },
    { value: 'hours', label: 'Total Hours (High–Low)' },
    { value: 'topics', label: 'Topic Count (High–Low)' }
  ];

  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.75rem' }}>
        <div>
          <h2>Career Roadmaps Explorer</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Discover realistic engineering career paths across 9 branches, explore interactive learning routes, and build an hours-accurate personalized plan.</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => openModal(
            <CareerFinderModal
              branches={meta?.branches}
              defaultBranch={profileBranch}
              roadmaps={allSummaries.length ? allSummaries : roadmaps}
              profileSkills={profileSkills}
            />
          )}
        >
          <i className="fa-solid fa-compass" /> Career Finder Quiz
        </button>
      </div>

      {/* Filter Controls Card */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label"><i className="fa-solid fa-graduation-cap" /> Engineering Branch</label>
            <ModernSelect
              id="filter-branch"
              value={branchFilter}
              label="Engineering Branches"
              options={branchOptions}
              onChange={(val) => {
                setBranchFilter(val);
                fetchFiltered(val, categoryFilter, searchQ, sortBy);
              }}
            />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label"><i className="fa-solid fa-tags" /> Category</label>
            <ModernSelect
              id="filter-category"
              value={categoryFilter}
              label="Categories"
              options={categoryOptions}
              onChange={(val) => {
                setCategoryFilter(val);
                fetchFiltered(branchFilter, val, searchQ, sortBy);
              }}
            />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label"><i className="fa-solid fa-magnifying-glass" /> Search Roadmaps &amp; Skills</label>
            <input
              type="text"
              id="filter-q"
              className="form-control"
              placeholder="e.g. solar, React, Verilog, EV"
              value={searchQ}
              onChange={(e) => {
                const val = e.target.value;
                setSearchQ(val);
                clearTimeout(debounceRef.current);
                debounceRef.current = setTimeout(() => {
                  fetchFiltered(branchFilter, categoryFilter, val, sortBy);
                }, 280);
              }}
            />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label"><i className="fa-solid fa-arrow-up-wide-short" /> Sort By</label>
            <ModernSelect
              id="filter-sort"
              value={sortBy}
              label="Options"
              options={sortOptions}
              onChange={(val) => {
                setSortBy(val);
                fetchFiltered(branchFilter, categoryFilter, searchQ, val);
              }}
            />
          </div>
        </div>
      </div>

      {/* Roadmaps Grid */}
      <div className="features-grid" id="roadmaps-cards-grid" style={{ marginBottom: '3rem' }}>
        {!roadmaps.length ? (
          <div className="roadmaps-empty-state">
            <i className="fa-solid fa-compass-drafting" style={{ fontSize: '2.5rem', color: 'var(--text-subtle)', marginBottom: '1rem' }} />
            <h3 style={{ marginBottom: '0.5rem' }}>No career paths found</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Try changing your branch filter, category, or search query.</p>
          </div>
        ) : (
          roadmaps.map(r => {
            const branchesList = (r.branches || []).join(' • ');
            const topicCount = r.topicCount ?? (r.levels || []).reduce((count, lvl) => count + (lvl.topics || []).length, 0);
            const levelCount = r.levelCount ?? (r.levels?.length || 0);
            const estimatedHours = r.totalHours ?? (r.levels || []).flatMap(l => l.topics || []).reduce((s, t) => s + (t.estimatedHours || 0), 0);
            const recReasons = recommendedMap.get(r.slug);

            return (
              <div key={r.slug} className="feature-card roadmap-card">
                {recReasons && (
                  <div className="roadmap-card-rec">
                    <span className="badge badge-success" title={recReasons.join(' • ')}>
                      <i className="fa-solid fa-star" /> Recommended for you
                    </span>
                  </div>
                )}
                <div className="roadmap-card-meta">
                  <span className="badge badge-primary">{r.category}</span>
                  <span className="roadmap-card-topics"><i className="fa-solid fa-list-check" /> {topicCount} topics</span>
                </div>
                <h3 className="roadmap-card-title">{r.title}</h3>

                <div className="roadmap-card-suitable">
                  <i className="fa-solid fa-graduation-cap" /> Suitable: {branchesList}
                </div>

                <p className="roadmap-card-desc">{r.description}</p>

                <div className="roadmap-card-skills">
                  {(r.requiredSkills || []).slice(0, 4).map((sk, idx) => (
                    <span key={`${sk}-${idx}`} className="badge">{sk}</span>
                  ))}
                  {(r.tags || []).slice(0, 2).map((tg, idx) => (
                    <span key={`${tg}-${idx}`} className="badge roadmap-card-tag">#{tg}</span>
                  ))}
                </div>
                <div className="roadmap-card-stats">
                  <i className="fa-solid fa-signal" /> {levelCount} stages &nbsp; <i className="fa-regular fa-clock" /> ~{estimatedHours} hours
                </div>

                <div className="roadmap-card-actions">
                  <button
                    className="btn btn-primary btn-sm"
                    data-roadmap-slug={r.slug}
                    onClick={() => navigate(`/roadmaps/${encodeURIComponent(r.slug)}`)}
                  >
                    <i className="fa-solid fa-route" /> View Details
                  </button>
                  <button
                    className="btn btn-outline btn-sm"
                    title="Personalized Learning Plan"
                    data-roadmap-slug={r.slug}
                    onClick={() => openModal(<PersonalizeModal roadmap={r} initialSkills={profileSkills} />)}
                  >
                    <i className="fa-solid fa-wand-magic-sparkles" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </>
  );
}
