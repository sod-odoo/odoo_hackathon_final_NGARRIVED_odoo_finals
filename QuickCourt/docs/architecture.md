# QuickCourt: System Architecture

This document outlines the architecture, database schema, and API contract for the QuickCourt project.

## 1. Technology Stack

- **Frontend:** Next.js (React)
- **Backend:** Python 3.11+ with FastAPI
- **Database:** PostgreSQL 14+
- **Authentication:** JWT (JSON Web Tokens)

## 2. Database Schema

The schema is designed to be relational and normalized.

- **users:** Stores all users (roles: 'user', 'owner', 'admin').
- **facilities:** Stores venue information, linked to an owner. Must be approved by an admin.
- **courts:** Individual courts within a facility, each with its own sport type and pricing.
- **bookings:** Transactional table linking a `user` to a `court` for a specific time.
- **reviews:** User-submitted reviews for a `facility`.
- **amenities & facility_amenities:** Many-to-many relationship for venue amenities.

## 3. API Contract (Core Endpoints)

This defines the initial set of endpoints our backend will expose.

### Authentication (`/api/v1/auth`)

- **`POST /register`**: Creates a new user.
  - **Request Body:** `{ "full_name": "...", "email": "...", "password": "..." }`
  - **Response (201):** `{ "id": ..., "email": "...", "full_name": "..." }`
- **`POST /login`**: Authenticates a user.
  - **Request Body:** `{ "username": "email", "password": "..." }` (OAuth2 compatible)
  - **Response (200):** `{ "access_token": "...", "token_type": "bearer" }`

### Facilities (`/api/v1/facilities`)

- **`GET /`**: Get a list of all approved facilities.
  - **Query Params:** `?search=...`, `?sport_type=...`
  - **Response (200):** `[ { "id": ..., "name": "...", ... } ]`
- **`GET /{facility_id}`**: Get details for a single facility.
  - **Response (200):** `{ "id": ..., "name": "...", "courts": [...], "reviews": [...] }`