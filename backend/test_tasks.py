import os
import tempfile

os.environ["TASKS_DB"] = os.path.join(tempfile.mkdtemp(), "test.db")

from fastapi.testclient import TestClient  # noqa: E402

from db import init_db  # noqa: E402
from main import app  # noqa: E402

init_db()

client = TestClient(app)


def test_task_lifecycle():
    created = client.post("/tasks", json={"title": "Write report"})
    assert created.status_code == 201
    task_id = created.json()["id"]
    assert client.patch(f"/tasks/{task_id}", json={"status": "Done"}).json()["status"] == "Done"
    assert len(client.get("/tasks?status=Done").json()) == 1
    assert client.get("/stats").json()["done"] == 1
    assert client.delete(f"/tasks/{task_id}").status_code == 204
    assert client.delete(f"/tasks/{task_id}").status_code == 404


def test_rejects_blank_title():
    assert client.post("/tasks", json={"title": "   "}).status_code == 422
    assert client.post("/tasks", json={"title": "x", "priority": "Urgent"}).status_code == 422
