import React, { useEffect, useState } from 'react';
import TaskItem from './TaskItem';
import { fetchTasks } from './api';

export default function TaskList({ status }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchTasks(status === 'all' ? undefined : status)
      .then(data => {
        setTasks(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [status]);

  if (loading) return <p>Loading tasks...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th style={{ textAlign: 'left' }}>Title</th>
          <th style={{ textAlign: 'left' }}>Priority</th>
          <th style={{ textAlign: 'left' }}>Status</th>
          <th style={{ textAlign: 'left' }}>Due Date</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map(task => (
          <TaskItem key={task.id} task={task} />
        ))}
      </tbody>
    </table>
  );
}
