# Quickstart

## Prerequisites
- Node.js 20+ installed
- npm, pnpm, or yarn available
- PostgreSQL 14+ installed and running

## Setup
1. Create the database:
   - `createdb team_calendar_dev`
2. Create a backend environment file at `backend/.env` with:
   ```env
   DATABASE_URL=postgres://<user>:<password>@localhost:5432/team_calendar_dev
   PORT=4000
   ```
3. Install dependencies:
   - `cd backend && npm install`
   - `cd frontend && npm install`
4. Prepare the database schema:
   - `cd backend && npm run migrate`
   - If you are not using npm scripts, apply the SQL migrations directly with:
     `psql "$DATABASE_URL" -f backend/migrations/001-create-events.sql -f backend/migrations/002-create-attendance-responses.sql`

## Run the app
- Start the backend API:
  - `cd backend && npm run dev`
- Start the frontend app:
  - `cd frontend && npm run dev`

## Access
- Open the browser at `http://localhost:5173` (or the Vite frontend URL).
- The frontend will connect to the backend API (for example, `http://localhost:4000/api`).

## Notes
- No login is required for visitors.
- The site should support anonymous event creation and attendance responses.
- If you add a root coordination script, the root command can launch both services together with `concurrently` or `npm run dev`.
