/*
 * API client for TaskFlow
 * Provides functions for all backend endpoints at http://localhost:8000
 */

const API_ROOT = 'http://localhost:8000';

/**
 * Fetch list of tasks, optionally filtered by status.
 * @param {string} [status] - one of 'Todo', 'In-Progress', 'Done' or undefined for all.
 * @returns {Promise<Array>} resolves to array of task objects
 */
export const fetchTasks = async (status) => {
    const url = status && status !== 'all'
        ? `${API_ROOT}/tasks?status=${encodeURIComponent(status)}`
        : `${API_ROOT}/tasks`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch tasks: ${res.status}`);
    return res.json();
};

/**
 * Create a new task.
 * @param {Object} payload - task fields (title, description?, priority?, status?, due_date?)
 * @returns {Promise<Object>} created task object
 */
export const createTask = async (payload) => {
    const res = await fetch(`${API_ROOT}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    if (!res.ok) {
        const err = await res.json();
        throw err;
    }
    return res.json();
};

/**
 * Update an existing task (partial update).
 * @param {number|string} id - task identifier
 * @param {Object} data - fields to update
 * @returns {Promise<Object>} updated task object
 */
export const updateTask = async (id, data) => {
    const res = await fetch(`${API_ROOT}/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    if (!res.ok) {
        const err = await res.json();
        throw err;
    }
    return res.json();
};

/**
 * Delete a task.
 * @param {number|string} id - task identifier
 * @returns {Promise<void>}
 */
export const deleteTask = async (id) => {
    const res = await fetch(`${API_ROOT}/tasks/${id}`, {
        method: 'DELETE'
    });
    if (!res.ok) {
        const err = await res.text();
        throw new Error(`Delete failed: ${err}`);
    }
};

/**
 * Retrieve statistics.
 * @returns {Promise<Object>} statistics object
 */
export const fetchStats = async () => {
    const res = await fetch(`${API_ROOT}/stats`);
    if (!res.ok) throw new Error(`Failed to fetch stats: ${res.status}`);
    return res.json();
};
