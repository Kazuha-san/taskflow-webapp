import React, { useState } from 'react';
import TaskList from './TaskList';
import Filters from './Filters';
import Stats from './Stats';

export default function App() {
  const [statusFilter, setStatusFilter] = useState('all');

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>TaskFlow</h1>
      <Filters status={statusFilter} setStatus={setStatusFilter} />
      <TaskList status={statusFilter} />
      <Stats />
    </div>
  );
}
