/*
 * TaskFlow frontend logic - Day 13
 *
 * Fetch tasks and statistics from the backend (http://localhost:8000)
 * and render them into the page using textContent to avoid XSS.
 */

document.addEventListener('DOMContentLoaded', () => {
    const API_ROOT = 'http://localhost:8000';

    const statsContainer = document.getElementById('stats');
    const taskListContainer = document.querySelector('#task-list ul');

    // Helper to create an element with safe text
    const createSafeElement = (tag, text) => {
        const el = document.createElement(tag);
        el.textContent = text;
        return el;
    };

    // Render statistics
    const renderStats = (stats) => {
        // Clear previous content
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
        // Clear existing tasks
        taskListContainer.innerHTML = '';

        tasks.forEach(task => {
            const li = document.createElement('li');

            const title = createSafeElement('strong', task.title);
            li.appendChild(title);

            if (task.description) {
                const desc = createSafeElement('p', task.description);
                li.appendChild(desc);
            }

            const meta = createSafeElement('span',
                `Priority: ${task.priority} | Status: ${task.status} | Due: ${task.due_date || 'N/A'}`
            );
            li.appendChild(meta);

            taskListContainer.appendChild(li);
        });
    };

    // Fetch and render data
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
            // Simple fallback UI
            statsContainer.textContent = 'Failed to load statistics.';
            taskListContainer.textContent = 'Failed to load tasks.';
        }
    };

    loadData();
});
