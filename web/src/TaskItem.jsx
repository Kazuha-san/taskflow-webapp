import React from 'react';

export default function TaskItem({ task, onStatus, onDelete }) {
  return (
    <li className={`task priority-${task.priority.toLowerCase()}`}>
      <div>
        <strong>{task.title}</strong>
        {task.description && <p>{task.description}</p>}
        <small>{task.priority} priority{task.due_date ? ` · due ${task.due_date}` : ''}</small>
      </div>
      <div className="task-actions">
        <select aria-label={`Status of ${task.title}`} value={task.status}
          onChange={(e) => onStatus(task.id, e.target.value)}>
          <option>Todo</option>
          <option>In-Progress</option>
          <option>Done</option>
        </select>
        <button type="button" className="danger" onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </li>
  );
}
