# Social Score Pro — Monorepo Starter

A production-grade starter for a **Social Media Scoring Website**.

## Apps
- `backend/` — Node.js + TypeScript + Express + Prisma (PostgreSQL), BullMQ (Redis), JWT auth, Zod validation, Pino logs
- `frontend/` — React + Vite + TypeScript + Tailwind (user site + dashboard)
- `admin/` — React + Vite + TypeScript + Tailwind (admin portal)
- `infra/` — Docker Compose (Postgres, Redis, Nginx), GitHub Actions CI

## Quick Start (Dev)
1. Install Node 20+ and Docker.
2. `cp backend/.env.example backend/.env` and update secrets.
3. `docker compose -f infra/docker-compose.dev.yml up -d` (starts Postgres + Redis)
4. Backend:
   ```bash
   cd backend
   pnpm i  # or npm i / yarn
   pnpm prisma generate
   pnpm db:migrate
   pnpm dev
   ```
5. Frontend:
   ```bash
   cd ../frontend
   pnpm i
   pnpm dev
   ```
6. Admin:
   ```bash
   cd ../admin
   pnpm i
   pnpm dev
   ```

## Production (Docker)
- Set env files in `infra/env/` (copy from examples).
- `docker compose -f infra/docker-compose.prod.yml up -d --build`

## Security & Notes
- Never commit real secrets.
- OAuth tokens for social networks should be stored encrypted (at-rest) and rotated.
- All scoring is capped per platform at 1000; total 10,000.

## License
MIT
