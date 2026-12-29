import React, { useState } from 'react';

const empty = { title: '', description: '', priority: 'Medium', due_date: '' };

export default function TaskForm({ onAdd }) {
  const [form, setForm] = useState(empty);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const ok = await onAdd({ ...form, due_date: form.due_date || null });
    if (ok) setForm(empty);
  };

  return (
    <form className="task-form" onSubmit={submit}>
      <input name="title" placeholder="What needs doing?" value={form.title} onChange={change} required />
      <input name="description" placeholder="Details (optional)" value={form.description} onChange={change} />
      <select name="priority" aria-label="Priority" value={form.priority} onChange={change}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <input type="date" name="due_date" aria-label="Due date" value={form.due_date} onChange={change} />
      <button type="submit">Add task</button>
    </form>
  );
}
