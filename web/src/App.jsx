import React, { useCallback, useEffect, useState } from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import Filters from './Filters';
import Stats from './Stats';
import { createTask, deleteTask, fetchStats, fetchTasks, updateTask } from './api';

export default function App() {
  const [status, setStatus] = useState('all');
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, todo: 0, in_progress: 0, done: 0 });
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    const [list, counts] = await Promise.all([fetchTasks(status), fetchStats()]);
    setTasks(list);
    setStats(counts);
  }, [status]);

  const run = async (action) => {
    try {
      await action();
      await load();
      setError('');
      return true;
    } catch {
      setError('Something went wrong. Check that the backend is running.');
      return false;
    }
  };

  useEffect(() => { run(async () => {}); }, [load]);

  return (
    <>
      <header><h1>TaskFlow</h1></header>
      <Stats stats={stats} />
      <section><TaskForm onAdd={(task) => run(() => createTask(task))} /></section>
      <section>
        <Filters status={status} setStatus={setStatus} />
        {error && <p role="alert" className="error">{error}</p>}
        <TaskList tasks={tasks}
          onStatus={(id, value) => run(() => updateTask(id, { status: value }))}
          onDelete={(id) => run(() => deleteTask(id))} />
      </section>
    </>
  );
}
