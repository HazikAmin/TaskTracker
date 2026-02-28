
# TaskTrackr

A production-ready full‑stack task management app with authentication, REST API (OpenAPI/Swagger), Docker, CI, and a React + TypeScript frontend. Built with Express + Prisma + PostgreSQL on the backend.

## Features
- 🔐 Email/password auth with secure, signed, HTTP‑only cookies (JWT)
- ✅ CRUD for tasks (title, description, status, due date, tags)
- 📜 API documented via Swagger at `/api/docs`
- 🛡️ Security hardening: Helmet, CORS (credentials), rate limiting, centralized error handling
- 🧪 Tests (Jest + Supertest on the backend)
- 🐳 Docker & docker-compose for one‑command local prod
- 🔄 Prisma ORM with migrations + seed script
- 🧹 ESLint + Prettier, TypeScript everywhere
- 🚀 NGINX static hosting + reverse proxy for API
- ⚙️ GitHub Actions for CI: lint, test, build, docker build

## Quick Start (Docker)
```bash
# 1) Clone & enter
# git clone <your fork or repo url>
cd tasktrackr

# 2) Create backend env (you may keep defaults for local dev)
cp backend/.env.example backend/.env

# 3) Start everything
docker compose up --build -d

# 4) Initialize DB & seed
docker compose exec api npx prisma migrate deploy
docker compose exec api node dist/scripts/seed.js

# 5) Open app
open http://localhost  # Frontend on port 80 through NGINX
# API is on http://localhost/api and Swagger docs on http://localhost/api/docs
```

### Local Dev (without Docker)
- **Backend**
  ```bash
  cd backend
  cp .env.example .env
  npm install
  npx prisma migrate dev
  npm run dev
  ```
- **Frontend**
  ```bash
  cd frontend
  npm install
  npm run dev
  # open http://localhost:5173
  ```

> Ensure your `.env` on the backend has a valid `DATABASE_URL` (PostgreSQL) and secrets. In dev you can run a local Postgres or use Docker `db` service.

## Project Structure
```
{repo root}
├── backend/         # Express + Prisma API
├── frontend/        # React + Vite + TS SPA
├── nginx/           # NGINX reverse proxy & static hosting
├── docker-compose.yml
├── .github/workflows/ci.yml
└── docs/            # Architecture, security, and API docs
```

## Documentation
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- [docs/SECURITY.md](docs/SECURITY.md)
- [docs/SETUP.md](docs/SETUP.md)
- [docs/API.md](docs/API.md)
