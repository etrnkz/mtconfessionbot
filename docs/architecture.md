# Architecture

```
Telegram Bot (bot/)  <──>  FastAPI Backend (backend/)  <──>  PostgreSQL (database/)
                                   ^
                                   │
                           React/Vite WebApp (webapp/)
```

- `backend/` — FastAPI REST API, SQLAlchemy models, Pydantic schemas, Telegram notification sender.
- `bot/` — Telegram bot handlers (submission, moderation, stats, broadcasts).
- `database/` — PostgreSQL schema (`schema.sql`) and migrations (`migrations/`).
- `webapp/` — React + Vite comment & reaction web interface.
