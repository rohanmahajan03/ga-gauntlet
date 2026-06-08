## players

| Field          | Type    | Notes                                      |
|----------------|---------|--------------------------------------------|
| id             | integer | primary key                                |
| external_id    | integer | unique, indexed; source ID from football-data.org |
| name           | string  | indexed                                    |
| team           | string  |                                            |
| position       | string  |                                            |
| nationality    | string  | nullable                                   |
| season         | string  | e.g. "2024"; used as filter in list endpoint |
| goals          | integer | default 0                                  |
| assists        | integer | default 0                                  |
| appearances    | integer | default 0                                  |
| minutes_played | integer | default 0                                  |
| photo_url      | string  | nullable                                   |

## Connections

**Browser → ReactApp**
Vercel serves the bundled React SPA to the user's browser on initial page load.

**ReactApp → FastAPI**
React code makes HTTPS requests to the Railway backend for player data; Railway's CORS middleware validates the Vercel origin before forwarding.

**FastAPI → Routes**
FastAPI dispatches incoming requests to the appropriate router by path prefix (`/api/players`, `/api/health`).

**Routes → ORM**
Route handlers receive SQLAlchemy async sessions injected via `Depends(get_db)` to execute player queries.

**ORM → Neon PostgreSQL**
SQLAlchemy async engine connects via the asyncpg driver using the `DATABASE_URL` env var set on Railway.
