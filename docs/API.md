
# API

- **Docs**: Swagger UI at `/api/docs`.
- **Auth**: Cookie-based session. Send `credentials: 'include'` from the SPA.
- **Resources**:
  - `POST /api/auth/register`
  - `POST /api/auth/login`
  - `POST /api/auth/logout`
  - `GET  /api/me`
  - `GET  /api/tasks`
  - `POST /api/tasks`
  - `PATCH /api/tasks/:id`
  - `DELETE /api/tasks/:id`
