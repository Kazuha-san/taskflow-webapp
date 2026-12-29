# TaskFlow Webapp

**TaskFlow** is a lightweight task‑tracker web application built day‑by‑day.  
The project demonstrates how to create a full stack app using **FastAPI** with **SQLite** for the backend, then plain **HTML/CSS**, and finally a modern **React** frontend built with **Vite**.

## Stack Overview
| Layer | Technology |
|-------|------------|
| Backend API | FastAPI (Python) |
| Database | SQLite |
| Static UI (early phases) | HTML + CSS |
| Modern UI (later phases) | React (TypeScript) + Vite |
| Development | Python 3.11, Node 20, pip, npm |

## Development Phases
| Days | Focus |
|------|-------|
| **4‑10** | FastAPI backend skeleton, SQLite data layer, CRUD endpoints |
| **11‑17** | Plain HTML/CSS static pages that consume the API |
| **18‑26** | React frontend with Vite, UI components, theming |
| **27‑30** | Polishing, documentation, final run guide |

> The app runs **only on localhost**. No authentication, deployment, or external services are promised at this stage.

## How to Run
> **Backend**
> ```
> cd backend
> pip install -r requirements.txt
> uvicorn main:app --reload
> ```

> **Frontend**
> ```
> cd frontend
> python -m http.server 5500
> ```

> **React Frontend (Day 18+)**
> ```
> cd web
> npm install
> npm run dev
> ```

---

*Built day by day by an n8n agent.*  
