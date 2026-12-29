/*
 * TaskFlow frontend logic - Day 16
 *
 * Adds handling for filter buttons: clicking a filter updates the query
 * parameter `status`, reloads the task list accordingly, and highlights
 * the active filter button.
 */

document.addEventListener('DOMContentLoaded', () => {
    const API_ROOT = 'http://localhost:8000';

    const statsContainer = document.getElementById('stats');
    const taskListContainer = document.querySelector('#task-list ul');
    const form = document.getElementById('task-form');
    const filterSection = document.getElementById('filters');
    const filterButtons = filterSection.querySelectorAll('button[data-filter]');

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

    // Get current filter from URL (default 'all')
    const getCurrentFilter = () => {
        const params = new URLSearchParams(window.location.search);
        const f = params.get('status');
        return f ? f : 'all';
    };

    // Update URL query param without reloading the page
    const setFilterInUrl = (filter) => {
        const params = new URLSearchParams(window.location.search);
        if (filter === 'all') {
            params.delete('status');
        } else {
            params.set('status', filter);
        }
        const newUrl = `${window.location.pathname}?${params.toString()}`;
        window.history.replaceState({}, '', newUrl);
    };

    // Highlight active filter button
    const updateFilterHighlight = () => {
        const current = getCurrentFilter();
        filterButtons.forEach(btn => {
            if (btn.dataset.filter === current) {
                btn.classList.add('active-filter');
            } else {
                btn.classList.remove('active-filter');
            }
        });
    };

    // Load tasks and stats from backend, applying filter if present
    const loadData = async () => {
        try {
            const filter = getCurrentFilter();
            const tasksUrl = filter === 'all'
                ? `${API_ROOT}/tasks`
                : `${API_ROOT}/tasks?status=${encodeURIComponent(filter)}`;

            const [tasksRes, statsRes] = await Promise.all([
                fetch(tasksUrl),
                fetch(`${API_ROOT}/stats`)
            ]);

            if (!tasksRes.ok || !statsRes.ok) {
                throw new Error('Network response was not ok');
            }

            const tasks = await tasksRes.json();
            const stats = await statsRes.json();

            renderTasks(Array.isArray(tasks) ? tasks : []);
            renderStats(typeof stats === 'object' && stats !== null ? stats : {});
            updateFilterHighlight();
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

    // Attach filter button listeners
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = btn.dataset.filter;
            setFilterInUrl(filter);
            loadData();
        });
    });

    form.addEventListener('submit', submitTask);
    loadData();
});
