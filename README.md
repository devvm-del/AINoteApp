# AI Notes App

ITE 386 - Activity 1: A simple Notes App with a FastAPI backend, React frontend, and PostgreSQL database.

## Features

- Create, view, edit, and delete notes
- Newest notes shown first
- AI buttons (Summarize, Suggest Title) — return a friendly "AI is currently unavailable" message until the AI runtime is connected

## Tech Stack

| Layer      | Technology          |
| ---------- | ------------------- |
| Frontend   | React (Vite)        |
| Backend    | FastAPI (Python)    |
| Database   | PostgreSQL          |

## Prerequisites

- [Node.js](https://nodejs.org) (v18+)
- [Python](https://python.org) (3.12+)
- [PostgreSQL](https://postgresql.org) (running locally)

## Setup

### 1. Clone the repo

```powershell
git clone <repo-url>
cd ai-notes-app
```

### 2. Create the database

Open a terminal and run (enter your postgres password when prompted):

```powershell
psql -U postgres -c "CREATE DATABASE notes_db;"
```

> If `psql` is not in your PATH, use the full path:
> `"C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -c "CREATE DATABASE notes_db;"`

### 3. Configure environment

Copy `.env.example` to `.env` and set your own postgres password:

```powershell
Copy-Item .env.example .env
```

Edit `.env`:

```
DATABASE_URL=postgresql+psycopg2://postgres:<your_password>@localhost:5432/notes_db
```

`.env` is gitignored — never commit your password.

### 4. Run the backend

```powershell
cd backend
python -m venv .venv
.venv\Scripts\pip install -r requirements.txt
.venv\Scripts\uvicorn app.main:app --port 8000
```

The `notes` table is created automatically on first run.

### 5. Run the frontend (new terminal)

```powershell
cd frontend
npm install
npm run dev
```

## Verify

| What            | URL                              |
| --------------- | -------------------------------- |
| App             | http://localhost:5173            |
| API docs        | http://localhost:8000/docs       |
| Health check    | http://localhost:8000/api/health |

`/api/health` should return `"db": "ok"`. The AI part reports `"unavailable"` until the AI runtime is set up.

## API Endpoints

| Method | Endpoint                    | Description              |
| ------ | --------------------------- | ------------------------ |
| GET    | `/api/notes`                | List all notes (newest)  |
| POST   | `/api/notes`                | Create a note            |
| GET    | `/api/notes/{id}`           | Get one note             |
| PUT    | `/api/notes/{id}`           | Update a note            |
| DELETE | `/api/notes/{id}`           | Delete a note            |
| POST   | `/api/notes/{id}/summarize` | AI: summarize (stub)     |
| POST   | `/api/notes/{id}/title`     | AI: suggest title (stub) |
| GET    | `/api/health`               | DB / AI status           |

## Project Structure

```
.
├── .env.example        # config template (copy to .env)
├── backend/
│   ├── requirements.txt
│   └── app/
│       ├── main.py     # FastAPI routes
│       ├── database.py # PostgreSQL connection
│       ├── models.py   # notes table
│       ├── schemas.py  # request/response models
│       └── ai.py       # AI integration
└── frontend/
    ├── package.json
    └── src/
        ├── api.js      # backend API calls
        ├── App.jsx     # app state + CRUD
        └── components/
        
```



python -m uvicorn app.main:app --reload