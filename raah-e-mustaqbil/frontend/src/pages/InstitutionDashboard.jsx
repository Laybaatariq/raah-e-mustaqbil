import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { institutionAPI } from '../services/api';

const InstitutionDashboard = () => {
  const { user, logout } = useAuth();
  const [opportunities, setOpportunities] = useState([]);
  const [matches, setMatches] = useState([]);
  const [heatmap, setHeatmap] = useState([]);
  const [insights, setInsights] = useState(null);
  const [form, setForm] = useState({ title: '', type: 'internship', deadline: '', stipend: '', location: '', description: '' });

  const load = () => {
    institutionAPI.getOpportunities().then((r) => setOpportunities(r.data)).catch(() => {});
    institutionAPI.getMatches().then((r) => setMatches(r.data.matches || [])).catch(() => {});
    institutionAPI.getHeatmap().then((r) => setHeatmap(r.data)).catch(() => {});
    institutionAPI.getMarketInsights().then((r) => setInsights(r.data)).catch(() => {});
  };

  useEffect(() => { load(); }, []);

  const postOpportunity = async (e) => {
    e.preventDefault();
    await institutionAPI.createOpportunity(form);
    setForm({ title: '', type: 'internship', deadline: '', stipend: '', location: '', description: '' });
    load();
  };

  return (
    <div className="dashboard">
      <nav className="navbar scrolled">
        <div className="nav-container">
          <Link to="/" className="nav-logo"><span className="brand">Raah-e-Mustaqbil AI</span></Link>
          <div className="nav-links">
            <span className="nav-link" style={{ color: 'rgba(255,255,255,0.5)' }}>Institution: {user?.email}</span>
            <button className="btn-secondary" onClick={logout}>Logout</button>
          </div>
        </div>
      </nav>

      <div className="container" style={{ paddingTop: '100px' }}>
        <div className="section-header">
          <span className="badge">Institution Portal</span>
          <h2>Opportunities & Insights</h2>
        </div>

        <div className="glass-card step-panel" style={{ marginBottom: '2rem' }}>
          <h3>Post Opportunity</h3>
          <form onSubmit={postOpportunity}>
            <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="internship">Internship</option>
              <option value="job">Job</option>
              <option value="scholarship">Scholarship</option>
              <option value="training">Training</option>
            </select>
            <input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} required />
            <input placeholder="Stipend" value={form.stipend} onChange={(e) => setForm({ ...form, stipend: e.target.value })} />
            <input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} />
            <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Post</button>
          </form>
        </div>

        <h3 style={{ marginBottom: '1rem' }}>Your Opportunities</h3>
        {opportunities.length === 0 && <p style={{ color: 'rgba(255,255,255,0.4)' }}>No opportunities posted yet.</p>}
        {opportunities.map((o) => (
          <div key={o.id} className="roadmap-item">{o.title} — {o.type} — Deadline: {o.deadline}</div>
        ))}

        <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Anonymized Student Matches</h3>
        {matches.map((m, i) => (
          <div key={i} className="roadmap-item">{m.major} — GPA: {m.gpa_range} — {m.city}</div>
        ))}

        <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Geographic Heatmap</h3>
        {heatmap.map((h) => (
          <div key={h.city} className="roadmap-item">{h.city}: {h.student_count} students</div>
        ))}

        {insights && (
          <>
            <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Top Skills</h3>
            {insights.topSkills?.map((s) => (
              <div key={s.skill} className="roadmap-item">{s.skill}: {s.count}</div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default InstitutionDashboard;