import React, { useEffect, useState } from 'react';
import { fetchStats } from './api';

export default function Stats() {
  const [stats, setStats] = useState({ total: 0, todo: 0, in_progress: 0, done: 0 });
  const [error, setError] = useState(null);

  const loadStats = async () => {
    try {
      const data = await fetchStats();
      setStats(data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to load stats');
    }
  };

  useEffect(() => {
    loadStats();
    // Refresh stats when the window gains focus (e.g., after task changes)
    const handleFocus = () => loadStats();
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  if (error) {
    return <div style={{ color: 'red' }}>Stats error: {error}</div>;
  }

  return (
    <div style={{ marginTop: '1rem', padding: '0.5rem', border: '1px solid #ccc' }}>
      <h3>Statistics</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li>Total tasks: {stats.total}</li>
        <li>Todo: {stats.todo}</li>
        <li>In‑Progress: {stats.in_progress}</li>
        <li>Done: {stats.done}</li>
      </ul>
    </div>
  );
}
