import React from 'react';
import TaskList from './TaskList';

export default function App() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>TaskFlow</h1>
      <TaskList />
    </div>
  );
}
