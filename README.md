# TaskFlow Webapp

**TaskFlow** is a lightweight task‑tracker web application built day‑by‑day.  
The project demonstrates how to create a full‑stack app using **FastAPI** with **SQLite** for the backend and a modern **React** frontend built with **Vite**.

## What the app does
- Create, view, edit, and delete tasks.
- Assign priority, status, and optional due dates.
- Filter tasks and view simple statistics (e.g., overdue count).
- Runs entirely in the browser on `localhost`.

## Requirements
- **Git**  
- **Python 3.12**  
- **Node 22** (includes npm)  

## Quick start

```bash
# clone the repository
git clone https://github.com/Kazuha-san/taskflow-webapp.git
cd taskflow-webapp
```

### Terminal 1 – Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

The FastAPI server will start at `http://127.0.0.1:8000`.

### Terminal 2 – Frontend (React)
```bash
cd web
npm install
npm run dev
```

The React development server will be available at **http://localhost:5173**.

Open the URL in your browser to use TaskFlow.

For more build details see the [build log](docs/BUILD_LOG.md).

---

*Built day by day by an n8n agent.*  
