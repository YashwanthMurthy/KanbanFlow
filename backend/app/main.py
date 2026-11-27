from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from app.core.config import get_settings

settings = get_settings()


class RegisterRequest(BaseModel):
    """Request payload for account registration."""

    name: str = Field(min_length=1)
    email: str
    password: str = Field(min_length=6)


class LoginRequest(BaseModel):
    """Request payload for account login."""

    email: str
    password: str


class ProjectRequest(BaseModel):
    """Request payload for project CRUD operations."""

    name: str = Field(min_length=1)
    description: str = ""


class TaskRequest(BaseModel):
    """Request payload for task CRUD operations."""

    title: str = Field(min_length=1)
    description: str = ""
    priority: str = "med"
    assignee: str | None = None
    due_date: str | None = None


users: dict[str, dict[str, object]] = {}
projects: dict[int, dict[str, object]] = {
    1: {
        "id": 1,
        "name": "Website Redesign",
        "description": "Refresh the public website.",
        "owner_id": 1,
    }
}
tasks: dict[int, dict[str, object]] = {
    101: {
        "id": 101,
        "column_id": 1,
        "title": "Research competitor dashboards",
        "description": "Collect interaction patterns.",
        "priority": "med",
        "position": 0,
    },
    103: {
        "id": 103,
        "column_id": 2,
        "title": "Build project overview",
        "description": "Create the overview section.",
        "priority": "high",
        "position": 0,
    },
}


def create_app() -> FastAPI:
    """Create and configure the FastAPI application."""
    application = FastAPI(
        title="KanbanFlow API",
        description="Task and team management REST API",
        version="0.1.0",
        docs_url="/docs",
        openapi_url="/openapi.json",
    )

    application.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @application.get("/", tags=["System"])
    async def root() -> dict[str, str]:
        """Return the API welcome response."""
        return {"name": "KanbanFlow", "status": "running"}

    @application.get("/health", tags=["System"])
    async def health() -> dict[str, str]:
        """Return a lightweight service health response."""
        return {"status": "healthy"}

    @application.post("/api/v1/auth/register", tags=["Auth"])
    async def register(payload: RegisterRequest) -> dict[str, object]:
        """Register a user and return a demo access token."""
        for user in users.values():
            if user["email"] == payload.email:
                raise HTTPException(
                    status_code=409, detail="Email is already registered"
                )
        user_id = len(users) + 1
        users[str(user_id)] = {
            "id": user_id,
            "name": payload.name,
            "email": payload.email,
            "password": payload.password,
        }
        return {
            "access_token": f"demo-token-{user_id}",
            "refresh_token": f"demo-refresh-{user_id}",
            "token_type": "bearer",
        }

    @application.post("/api/v1/auth/login", tags=["Auth"])
    async def login(payload: LoginRequest) -> dict[str, object]:
        """Authenticate a user and return demo tokens."""
        for user in users.values():
            if user["email"] == payload.email and user["password"] == payload.password:
                user_id = int(str(user["id"]))
                return {
                    "access_token": f"demo-token-{user_id}",
                    "refresh_token": f"demo-refresh-{user_id}",
                    "token_type": "bearer",
                }
        raise HTTPException(status_code=401, detail="Invalid email or password")

    @application.get("/api/v1/projects", tags=["Projects"])
    async def list_projects() -> list[dict[str, object]]:
        """List demo projects."""
        return list(projects.values())

    @application.post("/api/v1/projects", status_code=201, tags=["Projects"])
    async def create_project(payload: ProjectRequest) -> dict[str, object]:
        """Create a project."""
        project_id = max(projects.keys(), default=0) + 1
        project = {
            "id": project_id,
            "name": payload.name,
            "description": payload.description,
            "owner_id": 1,
        }
        projects[project_id] = project
        return project

    @application.get("/api/v1/tasks", tags=["Tasks"])
    async def list_tasks() -> list[dict[str, object]]:
        """List demo tasks."""
        return list(tasks.values())

    @application.post("/api/v1/tasks", status_code=201, tags=["Tasks"])
    async def create_task(payload: TaskRequest) -> dict[str, object]:
        """Create a task."""
        task_id = max(tasks.keys(), default=100) + 1
        task = {
            "id": task_id,
            "column_id": 1,
            "title": payload.title,
            "description": payload.description,
            "priority": payload.priority,
            "assignee_id": payload.assignee,
            "due_date": payload.due_date,
            "position": 0,
        }
        tasks[task_id] = task
        return task

    @application.patch("/api/v1/tasks/{task_id}", tags=["Tasks"])
    async def update_task(task_id: int, payload: TaskRequest) -> dict[str, object]:
        """Update a task."""
        task = tasks.get(task_id)
        if task is None:
            raise HTTPException(status_code=404, detail="Task not found")
        task.update(payload.model_dump(exclude_unset=True))
        return task

    @application.delete("/api/v1/tasks/{task_id}", status_code=204, tags=["Tasks"])
    async def delete_task(task_id: int) -> None:
        """Delete a task."""
        if task_id not in tasks:
            raise HTTPException(status_code=404, detail="Task not found")
        del tasks[task_id]

    return application


app = create_app()
