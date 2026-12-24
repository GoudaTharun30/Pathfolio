import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API } from '../services/api';
import { useToast } from '../context/ToastContext';

export default function ProfilePage() {
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('basic');

  const [basicInfo, setBasicInfo] = useState({ fullName: '', email: '', phone: '', location: '', aboutMe: '' });
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState('');
  const [education, setEducation] = useState([]);
  const [experience, setExperience] = useState([]);
  const [projects, setProjects] = useState([]);
  const [links, setLinks] = useState({ github: '', linkedin: '', website: '' });

  const hydrateFromProfile = (p) => {
    const basic = p?.basicInfo || {};
    setBasicInfo({
      fullName: basic.fullName || '',
      email: basic.email || '',
      phone: basic.phone || '',
      location: basic.location || '',
      aboutMe: basic.aboutMe || ''
    });
    setSkills(Array.isArray(p?.skills) ? [...p.skills] : []);
    setEducation(Array.isArray(p?.education) ? p.education.map(e => ({ ...e })) : []);
    setExperience(Array.isArray(p?.experience) ? p.experience.map(e => ({ ...e })) : []);
    setProjects(Array.isArray(p?.projects) ? p.projects.map(pr => ({
      ...pr,
      technologiesText: Array.isArray(pr.technologies) ? pr.technologies.join(', ') : (pr.technologiesText || '')
    })) : []);
    const l = p?.links || {};
    setLinks({
      github: l.github || '',
      linkedin: l.linkedin || '',
      website: l.website || ''
    });
  };

  const fetchProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const p = await API.request('/profile');
      hydrateFromProfile(p);
      setLoading(false);
    } catch (err) {
      setError(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const p = await API.request('/profile');
        if (active) {
          hydrateFromProfile(p);
          setLoading(false);
        }
      } catch (err) {
        if (active) {
          setError(err);
          setLoading(false);
        }
      }
    })();
    return () => { active = false; };
  }, []);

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
        <button type="button" className="btn btn-primary" onClick={fetchProfile}>
          <i className="fa-solid fa-rotate-right" /> Retry
        </button>
      </div>
    );
  }

  const addSkill = () => {
    const val = newSkill.trim();
    if (!val) return;
    if (!skills.includes(val)) setSkills(prev => [...prev, val]);
    setNewSkill('');
  };

  const saveAllChanges = async () => {
    setSaving(true);
    const payload = {
      basicInfo,
      skills,
      education,
      experience,
      projects: projects.map(pr => ({
        projectSlug: pr.projectSlug || undefined,
        source: pr.source || undefined,
        name: pr.name || '',
        technologies: String(pr.technologiesText ?? (pr.technologies || []).join(', '))
          .split(',')
          .map(s => s.trim())
          .filter(Boolean),
        githubUrl: pr.githubUrl || '',
        liveUrl: pr.liveUrl || '',
        description: pr.description || ''
      })),
      links
    };

    try {
      const res = await API.request('/profile', {
        method: 'PUT',
        body: JSON.stringify(payload)
      });
      showToast('Profile updated successfully!');
      if (res?.profile) hydrateFromProfile(res.profile);
    } catch {
      // Toast handled by API.request
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card" style={{ marginBottom: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <h2>User Profile</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Your profile information automatically powers your Resumes, Portfolios, and AI recommendations.</p>
        </div>
        <button className="btn btn-primary btn-sm" id="profile-save-btn" onClick={saveAllChanges} disabled={saving}>
          {saving ? (
            <><i className="fa-solid fa-spinner fa-spin" /> Saving...</>
          ) : (
            <><i className="fa-solid fa-floppy-disk" /> Save Profile</>
          )}
        </button>
      </div>

      {/* Profile Tabs Header */}
      <div className="tabs-header">
        <button className={`tab-btn${activeTab === 'basic' ? ' active' : ''}`} onClick={() => setActiveTab('basic')}>Basic Info</button>
        <button className={`tab-btn${activeTab === 'skills' ? ' active' : ''}`} onClick={() => setActiveTab('skills')}>Skills ({skills.length})</button>
        <button className={`tab-btn${activeTab === 'education' ? ' active' : ''}`} onClick={() => setActiveTab('education')}>Education ({education.length})</button>
        <button className={`tab-btn${activeTab === 'experience' ? ' active' : ''}`} onClick={() => setActiveTab('experience')}>Experience ({experience.length})</button>
        <button className={`tab-btn${activeTab === 'projects' ? ' active' : ''}`} onClick={() => setActiveTab('projects')}>Projects ({projects.length})</button>
        <button className={`tab-btn${activeTab === 'links' ? ' active' : ''}`} onClick={() => setActiveTab('links')}>Links &amp; Preferences</button>
      </div>

      {/* Tab 1: Basic Info */}
      <div id="tab-basic" className="tab-pane" style={{ display: activeTab === 'basic' ? 'block' : 'none' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" id="prof-fullname" className="form-control" value={basicInfo.fullName} onChange={e => setBasicInfo({ ...basicInfo, fullName: e.target.value })} placeholder="Tharun Kumar" />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" id="prof-email" className="form-control" value={basicInfo.email} onChange={e => setBasicInfo({ ...basicInfo, email: e.target.value })} placeholder="tharun@example.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input type="text" id="prof-phone" className="form-control" value={basicInfo.phone} onChange={e => setBasicInfo({ ...basicInfo, phone: e.target.value })} placeholder="+1 (555) 000-0000" />
          </div>
          <div className="form-group">
            <label className="form-label">Location</label>
            <input type="text" id="prof-location" className="form-control" value={basicInfo.location} onChange={e => setBasicInfo({ ...basicInfo, location: e.target.value })} placeholder="San Francisco, CA" />
          </div>
          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label className="form-label">About Me (Bio Summary)</label>
            <textarea id="prof-about" className="form-control" value={basicInfo.aboutMe} onChange={e => setBasicInfo({ ...basicInfo, aboutMe: e.target.value })} placeholder="Brief professional overview of your skills and career interests..." />
          </div>
        </div>
      </div>

      {/* Tab 2: Skills */}
      <div id="tab-skills" className="tab-pane" style={{ display: activeTab === 'skills' ? 'block' : 'none' }}>
        <div style={{ marginBottom: '1.25rem' }}>
          <label className="form-label">Add New Skill</label>
          <div style={{ display: 'flex', gap: '0.5rem', maxWidth: '450px' }}>
            <input
              type="text"
              id="new-skill-input"
              className="form-control"
              placeholder="e.g. React, Node.js, Python"
              value={newSkill}
              onChange={e => setNewSkill(e.target.value)}
              onKeyPress={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); } }}
            />
            <button className="btn btn-primary btn-sm" onClick={addSkill}>Add</button>
          </div>
        </div>
        <div id="skills-chips-container" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {skills.map((sk, i) => (
            <span key={`${sk}-${i}`} className="badge badge-primary" style={{ fontSize: '0.85rem', padding: '0.4rem 0.85rem' }}>
              {sk}
              <i className="fa-solid fa-xmark" style={{ marginLeft: '0.5rem', cursor: 'pointer' }} onClick={() => setSkills(skills.filter((_, idx) => idx !== i))} />
            </span>
          ))}
        </div>
      </div>

      {/* Tab 3: Education */}
      <div id="tab-education" className="tab-pane" style={{ display: activeTab === 'education' ? 'block' : 'none' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h4>Education Entries</h4>
          <button className="btn btn-secondary btn-sm" onClick={() => setEducation(prev => [...prev, {}])}><i className="fa-solid fa-plus" /> Add Education</button>
        </div>
        <div id="education-items-list">
          {education.map((edu, i) => (
            <div key={i} className="card" style={{ marginBottom: '1rem', backgroundColor: 'var(--bg-input)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <strong>Education #{i + 1}</strong>
                <button className="btn btn-outline btn-sm" style={{ color: 'var(--danger)' }} onClick={() => setEducation(education.filter((_, idx) => idx !== i))}><i className="fa-solid fa-trash" /></button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
                <input type="text" className="form-control edu-institution" value={edu.institution || ''} onChange={e => setEducation(education.map((x, idx) => idx === i ? { ...x, institution: e.target.value } : x))} placeholder="Institution / University" />
                <input type="text" className="form-control edu-degree" value={edu.degree || ''} onChange={e => setEducation(education.map((x, idx) => idx === i ? { ...x, degree: e.target.value } : x))} placeholder="Degree (e.g. B.Tech / B.S.)" />
                <input type="text" className="form-control edu-branch" value={edu.branch || ''} onChange={e => setEducation(education.map((x, idx) => idx === i ? { ...x, branch: e.target.value } : x))} placeholder="Branch / Specialization" />
                <input type="text" className="form-control edu-start" value={edu.startYear || ''} onChange={e => setEducation(education.map((x, idx) => idx === i ? { ...x, startYear: e.target.value } : x))} placeholder="Start Year (2022)" />
                <input type="text" className="form-control edu-end" value={edu.endYear || ''} onChange={e => setEducation(education.map((x, idx) => idx === i ? { ...x, endYear: e.target.value } : x))} placeholder="End Year (2026)" />
                <input type="text" className="form-control edu-cgpa" value={edu.cgpa || ''} onChange={e => setEducation(education.map((x, idx) => idx === i ? { ...x, cgpa: e.target.value } : x))} placeholder="CGPA / Score" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tab 4: Experience */}
      <div id="tab-experience" className="tab-pane" style={{ display: activeTab === 'experience' ? 'block' : 'none' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h4>Experience Entries</h4>
          <button className="btn btn-secondary btn-sm" onClick={() => setExperience(prev => [...prev, {}])}><i className="fa-solid fa-plus" /> Add Experience</button>
        </div>
        <div id="experience-items-list">
          {experience.map((exp, i) => (
            <div key={i} className="card" style={{ marginBottom: '1rem', backgroundColor: 'var(--bg-input)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <strong>Experience #{i + 1}</strong>
                <button className="btn btn-outline btn-sm" style={{ color: 'var(--danger)' }} onClick={() => setExperience(experience.filter((_, idx) => idx !== i))}><i className="fa-solid fa-trash" /></button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <input type="text" className="form-control exp-company" value={exp.company || ''} onChange={e => setExperience(experience.map((x, idx) => idx === i ? { ...x, company: e.target.value } : x))} placeholder="Company Name" />
                <input type="text" className="form-control exp-role" value={exp.role || ''} onChange={e => setExperience(experience.map((x, idx) => idx === i ? { ...x, role: e.target.value } : x))} placeholder="Role / Title" />
                <input type="text" className="form-control exp-start" value={exp.startDate || ''} onChange={e => setExperience(experience.map((x, idx) => idx === i ? { ...x, startDate: e.target.value } : x))} placeholder="Start Date" />
                <input type="text" className="form-control exp-end" value={exp.endDate || ''} onChange={e => setExperience(experience.map((x, idx) => idx === i ? { ...x, endDate: e.target.value } : x))} placeholder="End Date (Present)" />
              </div>
              <textarea className="form-control exp-desc" value={exp.description || ''} onChange={e => setExperience(experience.map((x, idx) => idx === i ? { ...x, description: e.target.value } : x))} placeholder="Role description & achievements..." />
            </div>
          ))}
        </div>
      </div>

      {/* Tab 5: Projects */}
      <div id="tab-projects" className="tab-pane" style={{ display: activeTab === 'projects' ? 'block' : 'none' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h4>Projects</h4>
          <button className="btn btn-secondary btn-sm" onClick={() => setProjects(prev => [...prev, {}])}><i className="fa-solid fa-plus" /> Add Project</button>
        </div>
        <div id="project-items-list">
          {projects.map((proj, i) => {
            const isVerified = proj.source === 'pathfolio';
            return (
              <div key={i} className="card" style={{ marginBottom: '1rem', backgroundColor: 'var(--bg-input)' }} data-project-slug={proj.projectSlug || ''} data-project-source={proj.source || ''}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <strong>Project #{i + 1}</strong>
                    {isVerified && (
                      <>
                        <span className="badge badge-success"><i className="fa-solid fa-circle-check" /> Verified via Pathfolio</span>
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => navigate('/projects')} style={{ padding: '0.15rem 0.5rem', fontSize: '0.75rem' }}>View in Projects</button>
                      </>
                    )}
                  </div>
                  <button className="btn btn-outline btn-sm" style={{ color: 'var(--danger)' }} onClick={() => setProjects(projects.filter((_, idx) => idx !== i))}><i className="fa-solid fa-trash" /></button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <input type="text" className="form-control proj-name" value={proj.name || ''} onChange={e => setProjects(projects.map((x, idx) => idx === i ? { ...x, name: e.target.value } : x))} placeholder="Project Name" />
                  <input type="text" className="form-control proj-tech" value={proj.technologiesText ?? (proj.technologies || []).join(', ')} onChange={e => setProjects(projects.map((x, idx) => idx === i ? { ...x, technologiesText: e.target.value } : x))} placeholder="Tech Stack (comma separated)" />
                  <input type="text" className="form-control proj-github" value={proj.githubUrl || ''} onChange={e => setProjects(projects.map((x, idx) => idx === i ? { ...x, githubUrl: e.target.value } : x))} placeholder="GitHub URL" />
                  <input type="text" className="form-control proj-live" value={proj.liveUrl || ''} onChange={e => setProjects(projects.map((x, idx) => idx === i ? { ...x, liveUrl: e.target.value } : x))} placeholder="Live Demo URL" />
                </div>
                <textarea className="form-control proj-desc" value={proj.description || ''} onChange={e => setProjects(projects.map((x, idx) => idx === i ? { ...x, description: e.target.value } : x))} placeholder="Project features & description..." />
              </div>
            );
          })}
        </div>
      </div>

      {/* Tab 6: Links & Preferences */}
      <div id="tab-links" className="tab-pane" style={{ display: activeTab === 'links' ? 'block' : 'none' }}>
        <h4 style={{ marginBottom: '1rem' }}>Social &amp; Professional Links</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <div className="form-group">
            <label className="form-label"><i className="fa-brands fa-github" /> GitHub URL</label>
            <input type="text" id="link-github" className="form-control" value={links.github} onChange={e => setLinks({ ...links, github: e.target.value })} placeholder="https://github.com/username" />
          </div>
          <div className="form-group">
            <label className="form-label"><i className="fa-brands fa-linkedin" /> LinkedIn URL</label>
            <input type="text" id="link-linkedin" className="form-control" value={links.linkedin} onChange={e => setLinks({ ...links, linkedin: e.target.value })} placeholder="https://linkedin.com/in/username" />
          </div>
          <div className="form-group">
            <label className="form-label"><i className="fa-solid fa-globe" /> Personal Website</label>
            <input type="text" id="link-website" className="form-control" value={links.website} onChange={e => setLinks({ ...links, website: e.target.value })} placeholder="https://mywebsite.com" />
          </div>
        </div>
      </div>
    </div>
  );
}
