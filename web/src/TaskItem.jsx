import React from 'react';

export default function TaskItem({ task }) {
  const formattedDate = task.due_date
    ? new Date(task.due_date).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : '';

  return (
    <tr role="row">
      <td>{task.title}</td>
      <td>{task.priority}</td>
      <td>{task.status}</td>
      <td>{formattedDate}</td>
    </tr>
  );
}
