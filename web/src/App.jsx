import React, { useState, useEffect } from 'react';
import TaskList from './TaskList';
import Filters from './Filters';
import Stats from './Stats';
import { fetchTasks } from './api';

export default function App() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load tasks whenever the filter changes
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);
    fetchTasks(statusFilter)
      .then((data) => {
        if (isMounted) setTasks(data);
      })
      .catch((err) => {
        if (isMounted) setError(err.message || 'Failed to load tasks');
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [statusFilter]);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>TaskFlow</h1>
      <Filters status={statusFilter} setStatus={setStatusFilter} />
      {loading && <p aria-live="polite">Loading tasks…</p>}
      {error && <p role="alert" style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && <TaskList status={statusFilter} tasks={tasks} />}
      <Stats />
    </div>
  );
}
