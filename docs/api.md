# API

Base URL: `http://localhost:8000`

Task fields: `id`, `title` (required), `description`, `priority` (Low, Medium, High), `status` (Todo, In-Progress, Done), `due_date` (YYYY-MM-DD or null).

| Method | Path | Result |
|---|---|---|
| GET | /api/health | 200 |
| GET | /tasks?status=&priority= | 200, list |
| POST | /tasks | 201, or 422 if invalid |
| PATCH | /tasks/{id} | 200, 404 or 422 |
| DELETE | /tasks/{id} | 204 or 404 |
| GET | /stats | counts by status |
