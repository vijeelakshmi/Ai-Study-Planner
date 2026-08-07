# AI Study Planner

A full-stack study-planning app that helps students organize study work, track progress, and use AI-assisted planning tools.

## Features

- Secure user registration and login using JWT authentication
- Manage subjects, tasks, study sessions, scores, and exams
- Generate and reschedule personalized study plans
- AI chat, score prediction, and study-topic recommendations
- Pomodoro timer, performance tracking, analytics, and PDF reports

## Technology

- **Frontend:** React, Vite, Redux Toolkit, Tailwind CSS, Axios, Recharts
- **Backend:** Django, Django REST Framework, Simple JWT, Celery, Redis
- **Database / data tools:** SQLite, Pandas, scikit-learn

## Project structure

```text
Ai-Study-Planner/
├── frontend/              # React application
└── backend/               # Django REST API
    └── apps/
        ├── users/         # Authentication and user management
        ├── core/          # Subjects, tasks, sessions, scores, and exams
        ├── ai_engine/     # AI planning, predictions, recommendations, chat
        ├── analytics/     # Dashboard statistics and PDF reports
        └── notifications/ # Reminder tasks
```

## Getting started

### Prerequisites

- Node.js 18 or later
- Python 3.10 or later
- Redis (optional; required only for Celery reminder tasks)

### Start the backend

Open a terminal in `backend`:

```bash
python -m venv .venv
```

Activate the virtual environment, then run:

```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The backend runs at `http://localhost:8000`.

Optional `backend/.env` configuration:

```env
SECRET_KEY=replace-with-a-secure-secret
REDIS_URL=redis://localhost:6379/0
```

To run Celery workers when Redis is available:

```bash
celery -A backend worker --loglevel=info
```

### Start the frontend

Open another terminal in `frontend`:

```bash
npm install
npm run dev
```

The frontend is normally available at `http://localhost:5173`.

By default, it connects to `http://localhost:8000/api`. To change this, create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

## API endpoints

All API routes start with `/api/`. Protected routes require a bearer access token.

| Area | Endpoints |
| --- | --- |
| Authentication | `auth/register/`, `auth/login/`, `auth/token/refresh/` |
| Study management | `core/subjects/`, `core/tasks/`, `core/sessions/`, `core/scores/`, `core/exams/` |
| AI tools | `ai/plan/generate/`, `ai/plan/reschedule/`, `ai/predict/<subject_name>/`, `ai/recommend/`, `ai/chat/` |
| Analytics | `analytics/stats/`, `analytics/report/` |

## Commands

```bash
# Frontend linting and production build
npm run lint
npm run build

# Backend validation
python manage.py check
```

## Deployment notes

- The development database is SQLite (`backend/db.sqlite3`).
- CORS is open in the current development configuration; restrict it before deployment.
- Use a strong `SECRET_KEY`, set `DEBUG=False`, and configure `ALLOWED_HOSTS` for production.
