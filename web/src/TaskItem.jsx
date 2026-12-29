import React from 'react';

export default function TaskItem({ task }) {
  return (
    <tr>
      <td>{task.title}</td>
      <td>{task.priority}</td>
      <td>{task.status}</td>
      <td>{task.due_date ? new Date(task.due_date).toLocaleDateString() : ''}</td>
    </tr>
  );
}
