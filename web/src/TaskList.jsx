import React from 'react';
import TaskItem from './TaskItem';

export default function TaskList({ tasks, onStatus, onDelete }) {
  if (!tasks.length) return <p className="empty">No tasks here yet.</p>;
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onStatus={onStatus} onDelete={onDelete} />
      ))}
    </ul>
  );
}
