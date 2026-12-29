import React from 'react';

export default function Filters({ status, setStatus }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{ marginRight: '0.5rem' }}>
        Status:
        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
          style={{ marginLeft: '0.3rem' }}
        >
          <option value="all">All</option>
          <option value="Todo">Todo</option>
          <option value="In-Progress">In-Progress</option>
          <option value="Done">Done</option>
        </select>
      </label>
    </div>
  );
}
