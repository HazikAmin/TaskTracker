
# Security

- **Headers**: Helmet sets secure headers.
- **CORS**: Only allows configured origin; credentials enabled.
- **Rate limiting**: Global rate limit to reduce abuse. Tune per environment.
- **Auth**: Passwords hashed with bcrypt. JWT signed and stored in signed HTTP-only cookies.
- **Secrets**: Not committed. Use environment variables and a secrets manager in production.
- **Validation**: Zod-based body validation for critical endpoints.
- **OWASP ASVS**: Checklist-friendly structure; add SAST/DAST in CI for hardening.
