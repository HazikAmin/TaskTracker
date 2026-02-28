
# Architecture

```
[ Browser ]  <-->  [ NGINX ]  <-->  [ Express API ]  <-->  [ PostgreSQL ]
                         ^                |
                         |                v
                      Static SPA       Prisma ORM
```

- **Frontend**: React + Vite + TypeScript. Communicates with API at `/api` via NGINX.
- **API**: Express, with Helmet, CORS (credentials), rate limiting, robust error handling.
- **Auth**: JWT stored in **signed HTTP-only cookie** `session` to mitigate XSS. CSRF protected by cookie being `SameSite=Lax` and rate limiting. Consider CSRF tokens if issuing `SameSite=None`.
- **Data**: Prisma ORM, PostgreSQL. Migrations tracked in the repo; deployed via `prisma migrate deploy`.
- **Docs**: Swagger UI mounted at `/api/docs` based on OpenAPI spec generated from JSDoc annotations.
- **Ops**: Dockerized; NGINX serves built frontend and proxies `/api` to Express.
