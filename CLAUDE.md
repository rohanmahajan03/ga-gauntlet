# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with this repository.

## Project

Full-stack web app for comparing Premier League goals/assists (G/A) statistics. Users can search and compare player stats across seasons.

## Stack

- **Frontend:** React + TypeScript + Vite + Tailwind CSS v4 → deployed to Vercel
- **Backend:** FastAPI (Python 3.12) → deployed to Railway
- **Database:** PostgreSQL (Neon in production, Docker locally)
- **External data:** football-data.org API (`X-Auth-Token` header)

## Commands

### Frontend (`frontend/`)
```bash
npm run dev       # dev server on :5173 (proxies /api → :8000)
npm run build     # production build
npm run lint      # ESLint
```

### Backend (`backend/`)
```bash
source .venv/bin/activate
uvicorn app.main:app --reload           # dev server on :8000
uvicorn app.main:app --reload --port 8000  # explicit port
```

### Local database
```bash
docker compose up -d    # start Postgres on :5432
docker compose down     # stop
```

### Backend setup (first time)
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env    # then fill in FOOTBALL_DATA_API_KEY
```

## Architecture

```
frontend/src/
  components/   shared UI components
  pages/        route-level components
  services/     fetch wrappers calling /api/*
  types/        shared TypeScript interfaces

backend/app/
  main.py             FastAPI app + CORS + router registration
  core/
    config.py         pydantic-settings; reads .env
    database.py       async SQLAlchemy engine + Base + get_db()
  models/             SQLAlchemy ORM models (map to DB tables)
  schemas/            Pydantic request/response shapes
  api/routes/         FastAPI routers (one file per resource)
  services/
    football_data.py  httpx client for football-data.org API
```

All API routes are prefixed `/api` (e.g. `GET /api/players`). The Vite dev server proxies `/api` to `http://localhost:8000`, so the frontend always calls relative `/api/*` URLs — no hardcoded backend URL needed in frontend code.

## Deployment

| Service | What | Config |
|---|---|---|
| Vercel | React frontend | auto-detects Vite; set root dir to `frontend/` |
| Railway | FastAPI backend | uses `backend/Procfile` + `runtime.txt` |
| Neon | PostgreSQL | set `DATABASE_URL` env var on Railway |

**Environment variables needed on Railway:**
- `DATABASE_URL` — Neon connection string (`postgresql+asyncpg://...`)
- `FOOTBALL_DATA_API_KEY` — from football-data.org
- `CORS_ORIGINS` — production Vercel URL, e.g. `["https://ga-gauntlet.vercel.app"]`
