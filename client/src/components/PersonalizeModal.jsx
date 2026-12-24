import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API } from '../services/api';
import { useModal } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';

const DURATIONS = [
  { value: '2-weeks', weeks: 2, label: '2 Weeks (Crash Path)', text: '2 Weeks' },
  { value: '1-month', weeks: 4, label: '1 Month', text: '1 Month' },
  { value: '2-months', weeks: 8, label: '2 Months', text: '2 Months' },
  { value: '3-months', weeks: 12, label: '3 Months', text: '3 Months' },
  { value: '6-months', weeks: 24, label: '6 Months', text: '6 Months' },
  { value: '1-year', weeks: 52, label: '1 Year', text: '1 Year' }
];

const DAILY_HOURS = [
  { value: '0.5', hpw: 3.5, label: '30 min/day' },
  { value: '1', hpw: 7, label: '1 hour/day' },
  { value: '2', hpw: 14, label: '2 hours/day' },
  { value: '3', hpw: 21, label: '3+ hours/day' }
];

export default function PersonalizeModal({ roadmap, initialSkills = [] }) {
  const { closeModal } = useModal();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [duration, setDuration] = useState('3-months');
  const [dailyHours, setDailyHours] = useState('2');
  const [knownSkills, setKnownSkills] = useState(() => [...initialSkills]);
  const [skillInput, setSkillInput] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const addSkill = () => {
    const val = skillInput.trim();
    if (val && !knownSkills.some(s => s.toLowerCase() === val.toLowerCase())) {
      setKnownSkills(prev => [...prev, val]);
    }
    setSkillInput('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const dur = DURATIONS.find(d => d.value === duration) || DURATIONS[3];
    const hrs = DAILY_HOURS.find(h => h.value === dailyHours) || DAILY_HOURS[2];

    try {
      const res = await API.request('/learning-plan/generate', {
        method: 'POST',
        body: JSON.stringify({
          roadmapSlug: roadmap.slug,
          durationLabel: dur.label,
          durationWeeks: dur.weeks,
          dailyHoursLabel: hrs.label,
          hoursPerWeek: hrs.hpw,
          knownSkills
        })
      });
      await API.request('/profile', {
        method: 'PUT',
        body: JSON.stringify({ activeRoadmapId: roadmap.slug })
      });
      closeModal();
      showToast(res.message);
      navigate('/learning');
    } catch {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.9rem' }}>
        <div>
          <span className="badge badge-primary" style={{ marginBottom: '0.3rem' }}>Personalized Learning</span>
          <h3>{roadmap.title}</h3>
        </div>
        <button className="btn btn-outline btn-sm" onClick={closeModal}><i className="fa-solid fa-xmark" /></button>
      </div>

      <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
        Pathfolio schedules topics in topological prerequisite order within your exact weekly hours budget, and trims topics you already know to 25% review time.
      </p>

      <form id="personalize-form" data-roadmap-slug={roadmap.slug} onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label"><i className="fa-solid fa-calendar-days" /> How much time do you have to learn?</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.6rem', marginTop: '0.5rem' }}>
            {DURATIONS.map(d => (
              <label key={d.value} className="time-option-label">
                <input
                  type="radio"
                  name="time-duration"
                  value={d.value}
                  checked={duration === d.value}
                  onChange={() => setDuration(d.value)}
                />
                <span>{d.text}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="form-group" style={{ marginTop: '1.25rem' }}>
          <label className="form-label"><i className="fa-solid fa-clock" /> How much time can you study per day?</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.6rem', marginTop: '0.5rem' }}>
            {DAILY_HOURS.map(h => (
              <label key={h.value} className="time-option-label">
                <input
                  type="radio"
                  name="daily-hours"
                  value={h.value}
                  checked={dailyHours === h.value}
                  onChange={() => setDailyHours(h.value)}
                />
                <span>{h.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="form-group" style={{ marginTop: '1.25rem' }}>
          <label className="form-label"><i className="fa-solid fa-check-double" /> Skills You Already Know (marked as 25% review)</label>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.4rem' }}>
            <input
              type="text"
              id="known-skill-input"
              className="form-control"
              placeholder="Add skill (e.g. HTML5, Python, SQL)"
              value={skillInput}
              onChange={e => setSkillInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addSkill();
                }
              }}
            />
            <button type="button" className="btn btn-outline btn-sm" onClick={addSkill}>Add</button>
          </div>
          <div id="known-skills-chips" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.6rem' }}>
            {!knownSkills.length ? (
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No prefilled skills. Add any you already know to shorten their schedule time.</span>
            ) : (
              knownSkills.map((sk, i) => (
                <span key={`${sk}-${i}`} className="badge badge-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  {sk}
                  <button
                    type="button"
                    style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0, fontSize: '0.85rem' }}
                    onClick={() => setKnownSkills(knownSkills.filter((_, idx) => idx !== i))}
                    aria-label="Remove"
                  >
                    &times;
                  </button>
                </span>
              ))
            )}
          </div>
        </div>

        <style>{`
          .time-option-label {
            display: flex; align-items: center; justify-content: center;
            padding: 0.7rem 0.5rem; background-color: var(--bg-input);
            border: 1px solid var(--border-color); border-radius: var(--radius-md);
            cursor: pointer; font-size: 0.88rem; font-weight: 500; transition: var(--transition);
          }
          .time-option-label input { margin-right: 0.4rem; accent-color: var(--primary); }
          .time-option-label:hover { border-color: var(--primary); }
        `}</style>

        <button type="submit" className="btn btn-primary btn-block btn-lg" style={{ marginTop: '1.5rem' }} id="gen-path-btn" disabled={submitting}>
          {submitting ? (
            <><i className="fa-solid fa-spinner fa-spin" /> Calculating Priority Schedule...</>
          ) : (
            <><i className="fa-solid fa-wand-magic-sparkles" /> Create My Learning Path</>
          )}
        </button>
      </form>
    </>
  );
}
