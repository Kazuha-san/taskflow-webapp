/*
 * TaskFlow frontend logic - Day 15
 *
 * Adds handling for the "Add Task" form and introduces UI actions
 * to change a task's status and delete tasks. These actions call
 * the backend API, then refresh the task list and statistics.
 */

document.addEventListener('DOMContentLoaded', () => {
    const API_ROOT = 'http://localhost:8000';

    const statsContainer = document.getElementById('stats');
    const taskListContainer = document.querySelector('#task-list ul');
    const form = document.getElementById('task-form');

    // container for form errors
    const errorContainer = document.createElement('div');
    errorContainer.id = 'form-errors';
    errorContainer.style.color = 'red';
    form.parentNode.insertBefore(errorContainer, form.nextSibling);

    // Helper to create an element with safe text
    const createSafeElement = (tag, text) => {
        const el = document.createElement(tag);
        el.textContent = text;
        return el;
    };

    // Render statistics
    const renderStats = (stats) => {
        statsContainer.innerHTML = '';
        const title = createSafeElement('h2', 'Statistics');
        const list = document.createElement('ul');
        Object.entries(stats).forEach(([key, value]) => {
            const item = document.createElement('li');
            item.textContent = `${key}: ${value}`;
            list.appendChild(item);
        });
        statsContainer.appendChild(title);
        statsContainer.appendChild(list);
    };

    // Helper to send PATCH request to update a task
    const patchTask = async (id, data) => {
        try {
            const res = await fetch(`${API_ROOT}/tasks/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            if (!res.ok) {
                console.error('Failed to update task', await res.text());
            }
        } catch (e) {
            console.error('Error updating task', e);
        }
    };

    // Helper to delete a task
    const deleteTask = async (id) => {
        try {
            const res = await fetch(`${API_ROOT}/tasks/${id}`, {
                method: 'DELETE'
            });
            if (!res.ok) {
                console.error('Failed to delete task', await res.text());
            }
        } catch (e) {
            console.error('Error deleting task', e);
        }
    };

    // Render task list with action buttons
    const renderTasks = (tasks) => {
        taskListContainer.innerHTML = '';
        tasks.forEach(task => {
            const li = document.createElement('li');
            const title = createSafeElement('strong', task.title);
            li.appendChild(title);
            if (task.description) {
                li.appendChild(createSafeElement('p', task.description));
            }
            li.appendChild(createSafeElement('span',
                `Priority: ${task.priority} | Status: ${task.status} | Due: ${task.due_date || 'N/A'}`
            ));

            // Action buttons container
            const actions = document.createElement('div');
            actions.style.marginTop = '5px';

            // Status cycle button
            const statusBtn = document.createElement('button');
            statusBtn.textContent = 'Next Status';
            statusBtn.addEventListener('click', async (e) => {
                e.preventDefault();
                const statuses = ['Todo', 'In-Progress', 'Done'];
                const currentIdx = statuses.indexOf(task.status);
                const nextStatus = statuses[(currentIdx + 1) % statuses.length];
                await patchTask(task.id, { status: nextStatus });
                await loadData();
            });
            actions.appendChild(statusBtn);

            // Delete button
            const delBtn = document.createElement('button');
            delBtn.textContent = 'Delete';
            delBtn.style.marginLeft = '5px';
            delBtn.addEventListener('click', async (e) => {
                e.preventDefault();
                await deleteTask(task.id);
                await loadData();
            });
            actions.appendChild(delBtn);

            li.appendChild(actions);
            taskListContainer.appendChild(li);
        });
    };

    // Load tasks and stats from backend
    const loadData = async () => {
        try {
            const [tasksRes, statsRes] = await Promise.all([
                fetch(`${API_ROOT}/tasks`),
                fetch(`${API_ROOT}/stats`)
            ]);

            if (!tasksRes.ok || !statsRes.ok) {
                throw new Error('Network response was not ok');
            }

            const tasks = await tasksRes.json();
            const stats = await statsRes.json();

            renderTasks(Array.isArray(tasks) ? tasks : []);
            renderStats(typeof stats === 'object' && stats !== null ? stats : {});
        } catch (err) {
            console.error('Failed to load data:', err);
            statsContainer.textContent = 'Failed to load statistics.';
            taskListContainer.textContent = 'Failed to load tasks.';
        }
    };

    // Submit new task
    const submitTask = async (event) => {
        event.preventDefault();
        errorContainer.textContent = ''; // clear previous errors

        const formData = new FormData(form);
        const payload = {};
        formData.forEach((value, key) => {
            if (value !== '') payload[key] = value;
        });

        try {
            const res = await fetch(`${API_ROOT}/tasks`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const errData = await res.json();
                const messages = errData.detail
                    ? [errData.detail]
                    : Object.entries(errData).flatMap(([field, msgs]) =>
                          (Array.isArray(msgs) ? msgs : [msgs]).map(m => `${field}: ${m}`)
                      );
                errorContainer.textContent = messages.join(' ');
                return;
            }

            form.reset();
            await loadData();
        } catch (err) {
            console.error('Error submitting task:', err);
            errorContainer.textContent = 'Failed to submit task.';
        }
    };

    form.addEventListener('submit', submitTask);
    loadData();
});
