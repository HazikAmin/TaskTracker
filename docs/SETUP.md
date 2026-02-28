
# Setup Guide

1. **Clone repo** and create `.env` in backend (see `.env.example`).
2. **Start database** (Docker or local Postgres) and set `DATABASE_URL`.
3. **Migrate**: `npx prisma migrate dev` (dev) or `prisma migrate deploy` (prod).
4. **Seed**: `node dist/scripts/seed.js` (after build) or `ts-node src/scripts/seed.ts` (dev).
5. **Run** backend and frontend. Configure NGINX or use `docker-compose`.
