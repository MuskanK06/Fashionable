# API (Stage 1)

Base URL: `http://localhost:5000/api`. Protected routes need the header `Authorization: Bearer <token>`.

| Method | Path | Auth | Body | Result |
|---|---|---|---|---|
| GET | /health | none | none | `{status:"ok"}` |
| POST | /auth/register | none | name, email, password (8+), role (customer or designer), city, phone; designers also studio | 201 token, user (designers start as pending) |
| POST | /auth/login | none | email, password | token, user, profileStatus (designers) |
| GET | /auth/me | token | none | current user |
| PUT | /auth/me | token | name, city, phone | updated user |

Errors return `{ "message": "..." }` with status 400, 401, 403, 404, 409 or 500.
