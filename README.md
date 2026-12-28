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

*Future steps will add the frontend and database migrations.*

---

*Built day by day by an n8n agent.*  

--- docs/api.md ---
added API contract markdown with fields and endpoints

--- docs/brief.md ---
# TaskFlow Project Brief

**Overview**  
TaskFlow is a lightweight web‑based task tracker designed for individuals and small teams. It lets users create, view, edit, and organise tasks with essential fields such as title, description, priority, status, and due date.

**Goals**  
- Provide a simple, intuitive UI for managing daily tasks.  
- Offer a clean RESTful API that can be consumed by any frontend.  
- Keep the codebase minimal and well‑structured to serve as a learning‑by‑doing example.  
- Deliver a fully functional prototype within 30 days, with each day dedicated to a concrete development phase.

**Core Features**  
| Feature | Description |
|---------|-------------|
| Task CRUD | Create, read, update, and delete tasks. |
| Prioritisation | Assign priority levels (e.g., Low, Medium, High). |
| Status tracking | Track status (Todo, In‑Progress, Done). |
| Due dates | Set and display optional due dates. |
| Filtering & stats | Filter tasks by status/priority and view simple statistics (e.g., overdue count). |
| Responsive UI | Simple HTML/CSS interface, later enhanced with React. |
| API client | Small JavaScript client library for interacting with the backend. |

**30‑Day Development Phases**

| Day | Phase | Primary Outcome |
|-----|-------|-----------------|
| 1 | **Project kickoff** | Project brief, goals, and roadmap defined. |
| 2 | Repository setup | Git repo, CI pipeline, basic README. |
| 3 | API design | OpenAPI spec, endpoint list. |
| 4 | Backend skeleton | Express/FastAPI scaffold, routing. |
| 5 | Database layer | SQLite/PostgreSQL connection, migrations. |
| 6 | Data models | ORM models for tasks. |
| 7 | Create & list | Endpoints to add tasks and list all. |
| 8 | Read, update, delete | Full CRUD API. |
| 9 | Validation | Input validation, error handling. |
|10| Filters & stats | Query parameters for filtering, simple stats endpoint. |
|11| HTML structure | Basic static page layout. |
|12| Base styling | Minimal CSS for usability. |
|13| List tasks in page | Render task list from API. |
|14| Add tasks | Form to create tasks via UI. |
|15| Complete & delete | UI actions for status change and removal. |
|16| Filtering UI | Controls to filter tasks client‑side. |
|17| Frontend polish | UX improvements, accessibility tweaks. |
|18| React setup | Add React build pipeline. |
|19| API client | Small JS module to call the REST API. |
|20| Theme in React | Light/dark theme switch. |
|21| Task list component | Reusable React component for task rows. |
|22| Task form component | Reusable component for creating/editing tasks. |
|23| Item actions | Buttons for complete, edit, delete. |
|24| Filters component | React component for status/priority filters. |
|25| Stats component | Display task statistics. |
|26| Loading & errors | UI handling for async states. |
|27| Animations | Subtle transitions for UX. |
|28| Bug review | QA, fix regressions. |
|29| Run guide | Documentation for running locally & deployment. |
|30| Final report | Summary, lessons learned, next steps. |

**Success Criteria**  
- All CRUD endpoints functional with proper validation.  
- UI allows a user to manage tasks without page reloads.  
- Basic filtering and statistics are accurate.  
- Project is fully documented and can be started with a single `docker-compose up` (or equivalent) command.

**Risks & Mitigations**  
- *Scope creep*: Stick to the defined feature set; postpone enhancements to future versions.  
- *Time overruns*: Allocate fixed timeboxes per day; if a phase overruns, truncate lower‑priority tasks.  
- *Technical debt*: Keep code simple, add comments, and refactor only when necessary.

---  
*Prepared on Day 1 of the 30‑day development plan.*  
