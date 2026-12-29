import React from 'react';

export default function Stats({ stats }) {
  return (
    <section id="stats" aria-label="Statistics">
      <p><strong>{stats.total}</strong> total</p>
      <p><strong>{stats.todo}</strong> to do</p>
      <p><strong>{stats.in_progress}</strong> in progress</p>
      <p><strong>{stats.done}</strong> done</p>
    </section>
  );
}
