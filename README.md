# Mini Shop

A small online shop built to learn full-stack development.

Stack: React, Vite, TypeScript, Tailwind, Express, PostgreSQL, Prisma.
## Live demo

https://adnan-mini-shop-web.onrender.com

Hosted on Render's free plan (static website + Docker API + PostgreSQL), deployed from `render.yaml`.
Notes: the API sleeps after 15 minutes without visitors, so the first request can take about a minute.
The free database expires after about 30 days, so treat this as a demo.

## Run it on your computer

- Daily development: start the database with `docker compose up -d`, then run `npm run dev` in `server` and `client`.
- Production-like copy (Docker images, website on http://localhost:8080): `docker compose -f docker-compose.prod.yml --env-file .env.docker up -d --build`

## Tests

`npm test` inside `server` (102 tests, uses a separate `minishop_test` database) and inside `client` (18 tests).
