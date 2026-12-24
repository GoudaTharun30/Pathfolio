import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API } from '../services/api';
import { useModal } from '../context/ModalContext';
import PersonalizeModal from './PersonalizeModal';

export default function CareerFinderModal({ branches, defaultBranch, roadmaps, profileSkills }) {
  const { openModal, closeModal } = useModal();
  const navigate = useNavigate();

  const branchList = branches?.length ? branches : ['CSE', 'IT', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Chemical', 'Biomedical', 'Aerospace'];

  const [branch, setBranch] = useState(defaultBranch || branchList[0]);
  const [domain, setDomain] = useState('software');
  const [env, setEnv] = useState('desk');
  const [math, setMath] = useState('high');
  const [style, setStyle] = useState('systems');
  const [mgmt, setMgmt] = useState('no');
  const [safety, setSafety] = useState('neutral');
  const [goal, setGoal] = useState('industry');

  const [top3, setTop3] = useState(null);
  const [aiNote, setAiNote] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const scored = (roadmaps || []).map(r => {
      let score = 0;
      const reasons = [];
      const tags = new Set((r.tags || []).map(t => t.toLowerCase()));
      const rBranches = r.branches || [];

      if (rBranches.includes(branch)) { score += 30; reasons.push(`Open to ${branch}`); }
      if (domain === 'career-prep' && tags.has('career-prep')) { score += 40; reasons.push('Focused on placements/exams'); }
      else if (domain === 'software' && tags.has('software') && !tags.has('hardware')) { score += 25; reasons.push('Pure software track'); }
      else if (domain === 'hardware' && tags.has('hardware')) { score += 25; reasons.push('Hardware / core engineering'); }
      else if (domain === 'hybrid' && (tags.has('embedded') || tags.has('robotics') || tags.has('automotive') || tags.has('iot'))) { score += 30; reasons.push('Hardware + software integration'); }

      if (env === 'field-work' && tags.has('field-work')) { score += 20; reasons.push('Includes field/plant operations'); }
      if (math === 'high' && tags.has('math-heavy')) { score += 18; reasons.push('Strong math/modeling focus'); }
      if (style === 'creative' && (tags.has('creative') || tags.has('design') || tags.has('ui') || tags.has('cad'))) { score += 18; reasons.push('Matches design/creative interest'); }
      else if (style === 'data' && (tags.has('data') || tags.has('analytics'))) { score += 20; reasons.push('Data & analytics oriented'); }
      else if (style === 'systems' && (tags.has('architecture') || tags.has('infrastructure') || tags.has('security') || tags.has('simulation'))) { score += 16; reasons.push('Systems/architecture focus'); }

      if (mgmt === 'yes' && tags.has('management')) { score += 20; reasons.push('Includes planning/management'); }
      if (safety === 'yes' && tags.has('safety-critical')) { score += 18; reasons.push('Safety-critical domain'); }
      if (goal === 'research' && (tags.has('research') || tags.has('exams'))) { score += 18; reasons.push('Aligns with R&D / higher studies'); }

      return { ...r, matchScore: score, reasons };
    }).sort((a, b) => b.matchScore - a.matchScore || a.title.localeCompare(b.title));

    const matched = scored.slice(0, 3);
    setTop3(matched);
    setAiNote('');

    const token = localStorage.getItem('pathfolio_token') || localStorage.getItem('token');
    if (token && matched.length) {
      setLoadingAi(true);
      try {
        const prompt = `A ${branch} engineering student interested in ${domain} (${style}, ${env} environment, goal: ${goal}) matched with ${matched.map(x => x.title).join(', ')}. Give a concise 2-sentence career counsellor tip.`;
        const aiRes = await API.request('/ai/chat', {
          method: 'POST',
          body: JSON.stringify({ prompt })
        });
        if (aiRes?.reply) setAiNote(aiRes.reply);
      } catch {
        setAiNote('');
      } finally {
        setLoadingAi(false);
      }
    }
  };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.85rem' }}>
        <div>
          <span className="badge badge-primary" style={{ marginBottom: '0.3rem' }}>Interactive Counsellor</span>
          <h3>Engineering Career Finder</h3>
        </div>
        <button className="btn btn-outline btn-sm" onClick={closeModal}><i className="fa-solid fa-xmark" /></button>
      </div>

      <form id="career-finder-form" onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.9rem' }}>
          <div className="form-group">
            <label className="form-label">1. Your Engineering Branch</label>
            <select id="cf-branch" className="form-control" value={branch} onChange={e => setBranch(e.target.value)}>
              {branchList.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">2. Primary Domain Preference</label>
            <select id="cf-domain" className="form-control" value={domain} onChange={e => setDomain(e.target.value)}>
              <option value="software">Pure Software / Apps / Cloud</option>
              <option value="hardware">Hardware, Circuits, Machines or Physical Systems</option>
              <option value="hybrid">Hybrid (Embedded, Robotics, EV, IoT)</option>
              <option value="career-prep">Placements / GATE / Higher Studies Prep</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">3. Work Environment</label>
            <select id="cf-env" className="form-control" value={env} onChange={e => setEnv(e.target.value)}>
              <option value="desk">Desk / Lab / Simulation</option>
              <option value="field-work">Site / Factory / Field &amp; Plant Operations</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">4. Math, Physics &amp; Theory Comfort</label>
            <select id="cf-math" className="form-control" value={math} onChange={e => setMath(e.target.value)}>
              <option value="high">High — love equations, modeling &amp; algorithms</option>
              <option value="medium">Moderate — prefer applied engineering tools</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">5. Creative UI vs Deep Systems</label>
            <select id="cf-style" className="form-control" value={style} onChange={e => setStyle(e.target.value)}>
              <option value="systems">Systems, Architecture &amp; Reliability</option>
              <option value="creative">Visual UI, CAD Design &amp; Product Craft</option>
              <option value="data">Data, Analytics &amp; Experimentation</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">6. Interest in Management &amp; Planning</label>
            <select id="cf-mgmt" className="form-control" value={mgmt} onChange={e => setMgmt(e.target.value)}>
              <option value="no">Prefer hands-on technical building</option>
              <option value="yes">Enjoy schedules, quality systems &amp; leadership</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">7. Safety-Critical / Regulated Industries?</label>
            <select id="cf-safety" className="form-control" value={safety} onChange={e => setSafety(e.target.value)}>
              <option value="neutral">No strong preference</option>
              <option value="yes">Yes (Aerospace, Medical, Power, Automotive, Security)</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">8. Target Goal</label>
            <select id="cf-goal" className="form-control" value={goal} onChange={e => setGoal(e.target.value)}>
              <option value="industry">Direct Industry Job / Startup</option>
              <option value="research">R&amp;D, MS/M.Tech or PSU Exams</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '1.25rem' }}>
          <i className="fa-solid fa-wand-magic-sparkles" /> Find My Top 3 Career Roadmaps
        </button>
      </form>

      <div id="career-finder-results" style={{ marginTop: '1.5rem' }}>
        {top3 && (
          <>
            <h4 style={{ marginBottom: '0.75rem' }}><i className="fa-solid fa-trophy" style={{ color: 'var(--primary)' }} /> Top 3 Matched Roadmaps</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {top3.map((r, idx) => (
                <div key={r.slug} style={{ background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.9rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: '220px' }}>
                    <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', marginBottom: '0.25rem' }}>
                      <span className="badge badge-primary">#{idx + 1} Match</span>
                      <span className="badge">{r.category}</span>
                    </div>
                    <strong>{r.title}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      {r.reasons.join(' • ')}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        closeModal();
                        navigate(`/roadmaps/${encodeURIComponent(r.slug)}`);
                      }}
                    >
                      Explore
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => openModal(<PersonalizeModal roadmap={r} initialSkills={profileSkills} />)}
                    >
                      Plan
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div id="cf-ai-insight" style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {loadingAi && <><i className="fa-solid fa-wand-magic-sparkles" /> Fetching counsellor note...</>}
              {!loadingAi && aiNote && (
                <div style={{ background: 'rgba(99,102,241,0.08)', borderLeft: '3px solid var(--primary)', padding: '0.75rem', borderRadius: 'var(--radius-sm)' }}>
                  <strong><i className="fa-solid fa-robot" /> Counsellor Note:</strong> {aiNote}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
}
