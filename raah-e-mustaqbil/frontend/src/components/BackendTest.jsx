import { useState, useEffect } from 'react';

export default function BackendTest() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Using the Vite proxy — just use '/api' prefix (no need for full URL)
    fetch('/api/student/test')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ color: '#94A3B8' }}>Testing backend connection...</p>;
  if (error) return <p style={{ color: '#EF4444' }}>Connection failed: {error}</p>;

  return (
    <div
      style={{
        background: 'rgba(16, 185, 129, 0.1)',
        border: '1px solid rgba(16, 185, 129, 0.3)',
        borderRadius: '12px',
        padding: '1rem 1.5rem',
        color: '#10B981',
        fontFamily: 'monospace',
        fontSize: '0.9rem',
        maxWidth: '500px',
        margin: '1rem auto',
      }}
    >
      <strong>✅ Backend Connected</strong>
      <pre style={{ margin: '0.5rem 0 0', whiteSpace: 'pre-wrap' }}>
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}