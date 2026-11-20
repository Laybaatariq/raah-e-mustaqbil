import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { adminAPI } from '../services/api';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [users, setUsers] = useState([]);
  const [flagged, setFlagged] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    adminAPI.getAnalytics().then((r) => setAnalytics(r.data)).catch(() => {});
    adminAPI.getUsers().then((r) => setUsers(r.data)).catch(() => {});
    adminAPI.getFlaggedFeedback().then((r) => setFlagged(r.data)).catch(() => {});
  }, []);

  const retrain = async () => {
    setMessage('Retraining...');
    try {
      await adminAPI.retrainModels();
      setMessage('Models retrained successfully!');
    } catch (err) {
      setMessage(err.response?.data?.error || 'Retraining failed');
    }
  };

  return (
    <div className="dashboard">
      <nav className="navbar scrolled">
        <div className="nav-container">
          <Link to="/" className="nav-logo"><span className="brand">Raah-e-Mustaqbil AI</span></Link>
          <div className="nav-links">
            <span className="nav-link" style={{ color: 'rgba(255,255,255,0.5)' }}>Admin: {user?.email}</span>
            <button className="btn-secondary" onClick={logout}>Logout</button>
          </div>
        </div>
      </nav>

      <div className="container" style={{ paddingTop: '100px' }}>
        <div className="section-header">
          <span className="badge">Admin Portal</span>
          <h2>System Management</h2>
        </div>

        {analytics && (
          <div className="features-grid" style={{ marginBottom: '2rem' }}>
            <div className="glass-card">
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Daily Active Users</p>
              <h3 style={{ fontSize: '2rem', fontFamily: "'Space Grotesk', sans-serif", color: '#D4A843' }}>{analytics.dailyActiveUsers}</h3>
            </div>
            <div className="glass-card">
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Total Users</p>
              <h3 style={{ fontSize: '2rem', fontFamily: "'Space Grotesk', sans-serif", color: '#D4A843' }}>{users.length}</h3>
            </div>
            <div className="glass-card">
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Flagged Feedback</p>
              <h3 style={{ fontSize: '2rem', fontFamily: "'Space Grotesk', sans-serif", color: '#D4A843' }}>{flagged.length}</h3>
            </div>
          </div>
        )}

        <button className="btn-primary" onClick={retrain} style={{ marginBottom: '2rem' }}>Trigger ML Retrain</button>
        {message && <p className="loading-text">{message}</p>}

        <h3 style={{ marginBottom: '1rem' }}>Users</h3>
        {users.map((u) => (
          <div key={u.id} className="roadmap-item">
            {u.email} — {u.role} — <span style={{ color: u.is_active ? '#00C853' : 'rgba(255,255,255,0.3)' }}>{u.is_active ? 'Active' : 'Inactive'}</span>
          </div>
        ))}

        <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Flagged Feedback (less than 2 stars)</h3>
        {flagged.map((f) => (
          <div key={f.id} className="roadmap-item">
            #{f.id} — {f.type} — Rating: {f.rating} — {f.feedback_text || 'No comment'}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;