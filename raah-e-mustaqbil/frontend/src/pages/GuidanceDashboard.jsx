import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const agents = [
  { id: 'careerGuide', icon: '🎯', title: 'Career Discovery', description: 'AI interviews you to find your ideal career path', color: '#6C3CE1', route: '/results/careerGuide' },
  { id: 'universitySuggester', icon: '🏛️', title: 'University Explorer', description: 'Find the best university match for your profile', color: '#00D4FF', route: '/results/universitySuggester' },
  { id: 'fypAssistant', icon: '📚', title: 'FYP/Thesis Finder', description: 'Discover the perfect FYP topic with research papers', color: '#FF6B6B', route: '/results/fypAssistant' },
  { id: 'academicPlanner', icon: '💼', title: 'Job/Internship Matcher', description: 'Match your skills to real job opportunities', color: '#FFD93D', route: '/results/academicPlanner' },
];

const recentActivities = [
  { icon: '🎯', text: 'Completed Career Assessment', time: '2 days ago' },
  { icon: '🏛️', text: '5 Universities Suggested', time: '1 week ago' },
  { icon: '📚', text: '3 FYP Topics Saved', time: '3 days ago' },
  { icon: '💼', text: 'Updated Skills Profile', time: '5 days ago' },
];

const tips = [
  "Complete your career assessment to unlock personalized university recommendations!",
  "Try the University Explorer to find your best-fit universities based on real merit data.",
  "Use the FYP Finder to discover trending research topics in your field.",
  "Update your skills profile to get better job matches.",
];

export default function GuidanceDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [tip] = useState(tips[Math.floor(Math.random() * tips.length)]);

  const name = user?.name || user?.email?.split('@')[0] || 'Student';

  const sidebarItems = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard' },
    { id: 'career', icon: '🎯', label: 'Career Discovery', route: '/results/careerGuide' },
    { id: 'university', icon: '🏛️', label: 'University Explorer', route: '/results/universitySuggester' },
    { id: 'fyp', icon: '📚', label: 'FYP/Thesis Finder', route: '/results/fypAssistant' },
    { id: 'job', icon: '💼', label: 'Job/Internship', route: '/results/academicPlanner' },
    { id: 'divider' },
    { id: 'profile', icon: '👤', label: 'My Profile', route: '/profile' },
    { id: 'settings', icon: '⚙️', label: 'Settings' },
    { id: 'history', icon: '📄', label: 'History' },
    { id: 'tips', icon: '💡', label: 'Tips' },
  ];

  return (
    <div>
      <div className="animated-gradient-bg" />

      {/* Top Navbar */}
      <nav className="navbar scrolled">
        <div className="nav-container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="mobile-nav-toggle" onClick={() => setSidebarOpen(!sidebarOpen)} style={{ display: 'none' }}>☰</button>
            <div className="nav-logo">
              <span className="brand logo-desktop">✨ Raah-e-Mustaqbil</span>
              <span className="brand logo-mobile">✨ Raah AI</span>
            </div>
          </div>
          <div className="nav-links">
            <button style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: '1.125rem', padding: '0.5rem' }}>🔔</button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #6C3CE1, #00D4FF)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.75rem', fontWeight: 700, color: '#FFFFFF',
              }}>
                {name.charAt(0).toUpperCase()}
              </div>
              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#FFFFFF' }}>{name}</span>
            </div>
            <button className="btn-secondary" onClick={() => { logout(); navigate('/'); }} style={{ padding: '0.5rem 1.25rem', fontSize: '0.8125rem' }}>Logout</button>
          </div>
        </div>
      </nav>

      <div className="dashboard-layout">
        {/* Sidebar */}
        <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-label">Navigation</div>
          {sidebarItems.map((item) => {
            if (item.id === 'divider') return <div key="divider" style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '0.75rem 0' }} />;
            return (
              <button key={item.id}
                className={`sidebar-item ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => {
                  if (item.route) navigate(item.route);
                  else setActiveSection(item.id);
                  setSidebarOpen(false);
                }}>
                <span className="sidebar-item-icon">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Main Content */}
        <main className="dashboard-main">
          {/* Welcome Header */}
          <div style={{ marginBottom: '2rem' }}>
            <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.75rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '0.5rem' }}>
              👋 As-salamu alaykum, {name}!
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1rem' }}>
              Where are you on your journey today?
            </p>
          </div>

          {/* Progress Section */}
          <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '1rem' }}>
              📊 Your Progress
            </h3>
            {[
              { label: 'Profile', pct: 80 },
              { label: 'Assessments', pct: 75 },
              { label: 'Achievements', pct: 45 },
            ].map((item) => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
                <span style={{ minWidth: '100px', fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)' }}>{item.label}</span>
                <div className="progress-bar" style={{ flex: 1 }}>
                  <div className="progress-bar-fill" style={{ width: `${item.pct}%` }} />
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#00D4FF', minWidth: '40px' }}>{item.pct}%</span>
              </div>
            ))}
          </div>

          {/* Journey Map - Agent Cards */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '1rem' }}>
              🗺️ Your Journey Map
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              {agents.map((agent, i) => (
                <div key={agent.id}
                  className={`glass-card agent-card agent-${agent.id === 'careerGuide' ? 'career' : agent.id === 'universitySuggester' ? 'university' : agent.id === 'fypAssistant' ? 'fyp' : 'job'}`}
                  style={{ padding: '1.25rem', cursor: 'pointer' }}
                  onClick={() => navigate(agent.route)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <div style={{
                      width: '40px', height: '40px', borderRadius: '10px',
                      background: `${agent.color}18`, border: `1px solid ${agent.color}30`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.125rem',
                    }}>{agent.icon}</div>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '0.9375rem', color: '#FFFFFF' }}>{agent.title}</div>
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8125rem', lineHeight: 1.5, marginBottom: '0.75rem' }}>{agent.description}</p>
                  <span style={{ color: agent.color, fontWeight: 600, fontSize: '0.8125rem' }}>✨ Start</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '1rem' }}>
              Recent Activity
            </h3>
            {recentActivities.map((activity, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 0',
                borderBottom: i < recentActivities.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
              }}>
                <span style={{ fontSize: '1.125rem' }}>{activity.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.875rem', color: '#FFFFFF' }}>{activity.text}</div>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>{activity.time}</span>
              </div>
            ))}
          </div>

          {/* Quick Tip */}
          <div className="glass-card" style={{ padding: '1.25rem', borderLeft: '3px solid #FFD93D' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
              <span style={{ fontSize: '1.25rem' }}>💡</span>
              <div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#FFD93D', marginBottom: '0.25rem' }}>Quick Tip</div>
                <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>{tip}</div>
              </div>
            </div>
          </div>

          {/* AI Disclaimer */}
          <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
            ⚠️ AI-generated guidance - Verify with official sources
          </div>
        </main>
      </div>
    </div>
  );
}