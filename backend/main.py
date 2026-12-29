from typing import Optional

from fastapi import FastAPI, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware

from db import get_conn, init_db
from models import Priority, Status, TaskIn, TaskOut, TaskUpdate

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5500"],
    allow_methods=["*"],
    allow_headers=["*"],
)
init_db()


def find(conn, task_id: int):
    row = conn.execute("SELECT * FROM tasks WHERE id = ?", (task_id,)).fetchone()
    if row is None:
        raise HTTPException(404, "Task not found")
    return dict(row)


@app.get("/api/health")
def health_check():
    return {"status": "ok"}


@app.get("/tasks", response_model=list[TaskOut])
def list_tasks(status: Optional[Status] = None, priority: Optional[Priority] = None):
    with get_conn() as conn:
        rows = [dict(r) for r in conn.execute("SELECT * FROM tasks ORDER BY id DESC")]
    return [r for r in rows
            if (status is None or r["status"] == status)
            and (priority is None or r["priority"] == priority)]


@app.post("/tasks", response_model=TaskOut, status_code=201)
def create_task(task: TaskIn):
    data = task.model_dump(mode="json")
    with get_conn() as conn:
        cur = conn.execute(
            "INSERT INTO tasks (title, description, priority, status, due_date) "
            "VALUES (:title, :description, :priority, :status, :due_date)", data)
        return find(conn, cur.lastrowid)


@app.patch("/tasks/{task_id}", response_model=TaskOut)
def update_task(task_id: int, changes: TaskUpdate):
    with get_conn() as conn:
        merged = find(conn, task_id)
        merged.update(changes.model_dump(mode="json", exclude_unset=True))
        try:
            data = TaskIn(**{k: v for k, v in merged.items() if k != "id"}).model_dump(mode="json")
        except ValueError:
            raise HTTPException(422, "Invalid task data")
        conn.execute(
            "UPDATE tasks SET title=:title, description=:description, priority=:priority, "
            "status=:status, due_date=:due_date WHERE id=:id", {**data, "id": task_id})
        return find(conn, task_id)


@app.delete("/tasks/{task_id}", status_code=204)
def delete_task(task_id: int):
    with get_conn() as conn:
        find(conn, task_id)
        conn.execute("DELETE FROM tasks WHERE id = ?", (task_id,))
    return Response(status_code=204)


@app.get("/stats")
def stats():
    with get_conn() as conn:
        statuses = [r[0] for r in conn.execute("SELECT status FROM tasks")]
    return {"total": len(statuses), "todo": statuses.count("Todo"),
            "in_progress": statuses.count("In-Progress"), "done": statuses.count("Done")}
