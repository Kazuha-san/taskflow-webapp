/*
 * TaskFlow frontend logic - Day 14
 *
 * Adds handling for the "Add Task" form: POSTs the new task to the backend,
 * then reloads the task list and statistics. Validation errors returned by
 * the API are displayed beneath the form.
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

    // Render task list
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
                // Assume errData contains {detail: '...'} or field errors
                const messages = errData.detail
                    ? [errData.detail]
                    : Object.entries(errData).flatMap(([field, msgs]) =>
                          (Array.isArray(msgs) ? msgs : [msgs]).map(m => `${field}: ${m}`)
                      );
                errorContainer.textContent = messages.join(' ');
                return;
            }

            // success – clear form and refresh data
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
