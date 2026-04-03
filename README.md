# Finance Dashboard Backend (Assessment Submission)

This is my backend implementation for the finance dashboard scenario.

I kept the solution intentionally small and modular so the business logic is easy to read and extend. The focus was correctness, clear role-based behavior, and maintainable API/service/data flow.

## What I Implemented

- User and role management (`viewer`, `analyst`, `admin`)
- User status management (`active`, `inactive`)
- Role-based authorization at middleware level
- Financial records CRUD
- Record filtering, sorting, and pagination
- Dashboard summary APIs with aggregation logic
- Input validation and structured error responses
- SQLite persistence with schema bootstrap
- Seed script for quick evaluation

## Tech Choices

- Node.js + Express
- SQLite (`sqlite3` + `sqlite`)
- UUID for ids
- API-key based auth (simple and sufficient for assignment scope)

I chose SQLite to keep setup friction low and make review easy.

## Project Structure

```text
src/
  app.js
  server.js
  config/
    env.js
    permissions.js
  db/
    connection.js
    init.js
    seed.js
  middleware/
    authenticate.js
    authorize.js
    validate.js
    notFoundHandler.js
    errorHandler.js
  modules/
    users/
      user.routes.js
      user.controller.js
      user.service.js
      user.repository.js
      user.schemas.js
    records/
      record.routes.js
      record.controller.js
      record.service.js
      record.repository.js
      record.schemas.js
    dashboard/
      dashboard.routes.js
      dashboard.controller.js
      dashboard.service.js
      dashboard.repository.js
      dashboard.schemas.js
  utils/
    asyncHandler.js
    httpError.js
    validators.js
```

## How To Run

1. Install dependencies:

```bash
npm install
```

2. Create env file:

```bash
# Linux/macOS
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

3. Seed users and sample financial entries:

```bash
npm run seed
```

4. Start API:

```bash
npm run dev
```

Default URL: `http://localhost:3000`

## Auth Model

Only `/` and `/health` are public. All other routes require this header:

```http
Authorization: Bearer <api_key>
```

Seed script prints API keys for each role.

## Role Behavior

- `viewer`
  - Can read dashboard endpoints
  - Cannot read or modify records
  - Cannot manage users
- `analyst`
  - Can read records
  - Can read dashboard endpoints
  - Cannot modify records or users
- `admin`
  - Full access to users
  - Full access to records
  - Can read dashboard endpoints

## API Endpoints

### Health

- `GET /health`

### Users

- `GET /users/me` (any authenticated user)
- `GET /users` (admin)
- `POST /users` (admin)
- `PATCH /users/:id` (admin)

Example `POST /users` body:

```json
{
  "name": "John Doe",
  "email": "john@finance.local",
  "role": "analyst",
  "status": "active"
}
```

### Records

- `GET /records` (analyst, admin)
- `GET /records/:id` (analyst, admin)
- `POST /records` (admin)
- `PATCH /records/:id` (admin)
- `DELETE /records/:id` (admin, soft delete)

Example `POST /records` body:

```json
{
  "amount": 1240.5,
  "type": "income",
  "category": "Freelance",
  "transactionDate": "2026-04-01",
  "notes": "Client payment"
}
```

Query params for `GET /records`:

- `type=income|expense`
- `category=<string>`
- `startDate=<ISO date>`
- `endDate=<ISO date>`
- `minAmount=<number>`
- `maxAmount=<number>`
- `page=<number>`
- `pageSize=<1..100>`
- `sortBy=transaction_date|amount|created_at|category`
- `sortOrder=asc|desc`

### Dashboard

- `GET /dashboard/overview`
  - total income, total expense, net balance, count
- `GET /dashboard/categories`
  - category-wise income/expense/net
- `GET /dashboard/trends?groupBy=monthly|weekly`
  - period trend data
- `GET /dashboard/recent-activity`
  - latest records

Optional date filters for dashboard endpoints:

- `startDate`
- `endDate`

## Validation and Errors

Validation is handled per module schema and applied with middleware.

Error response format:

```json
{
  "error": {
    "message": "Validation failed",
    "details": ["amount must be a non-negative number"]
  }
}
```

Common status codes:

- `400` validation/input issues
- `401` missing/invalid token
- `403` insufficient permissions/inactive user
- `404` resource not found
- `409` conflict (example: duplicate email)
- `500` unexpected server error

## Persistence Details

- SQLite file path is configurable via `DB_PATH`
- Schema auto-initializes on startup
- Record deletion is soft delete (`is_deleted = 1`)

## Assumptions

- API key auth is acceptable for this assignment
- Viewer can consume dashboard summaries only
- Analyst is read-only for records and summaries
- Admin handles all write operations
- Monetary amounts are stored as `REAL` for simplicity in this version

## Tradeoffs

- I used lightweight custom validation helpers to keep dependencies minimal
- I skipped a full migration framework to reduce setup overhead
- I did not add JWT/session flow because assignment allows mock/simple auth

## Quick Verification

After running seed and server:

```bash
curl http://localhost:3000/health
curl -H "Authorization: Bearer <admin_api_key>" http://localhost:3000/users/me
```

## Originality Note

This implementation was built specifically for this assignment scenario and organized around the stated requirements and constraints.
