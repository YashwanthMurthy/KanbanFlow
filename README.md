# KanbanFlow

KanbanFlow is a full-stack task and team management application built for a
remote software engineering internship portfolio. It uses FastAPI, SQLAlchemy,
MySQL, Vue 3, Bootstrap, and Docker.

## Technology

- Python 3.11+, FastAPI, Pydantic v2
- SQLAlchemy 2 async with asyncmy
- MySQL 8
- Alembic
- Vue 3 Composition API, Vite, Pinia, Vue Router
- Bootstrap 5 and Axios
- Docker Compose

## Quick start

### 1. Open the project

```powershell
cd "C:\Users\Boys Hostel SR-Patna\OneDrive\Desktop\Yashwanth Murthy\KanbanFlow"
```

### 2. Install and start the backend

```powershell
cd backend
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Keep this terminal open. The backend is available at:

- http://127.0.0.1:8000
- http://127.0.0.1:8000/health
- http://127.0.0.1:8000/docs

### 3. Start the frontend

Open a second terminal:

```powershell
cd "C:\Users\Boys Hostel SR-Patna\OneDrive\Desktop\Yashwanth Murthy\KanbanFlow\frontend"
npm install
npm run dev -- --host 127.0.0.1
```

Open http://127.0.0.1:5173 in your browser.

### 4. Stop the application

Press `Ctrl+C` in both terminal windows.

## Docker option

Docker Desktop must be installed and running:

```powershell
Copy-Item .env.example .env
docker compose up --build
```

## Local checks

```powershell
cd backend
python -m ruff check app
python -m black --check app
```

```powershell
cd frontend
npm run build
```

## Agile roadmap

Implementation is planned in twelve sprints, beginning with repository
bootstrapping and infrastructure and progressing through authentication,
projects, boards, tasks, comments, drag-and-drop, filters, tests, and CI.


