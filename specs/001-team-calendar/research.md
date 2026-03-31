Decision: Use React + TypeScript for the frontend, Node.js + Express for the backend, and PostgreSQL for persistent storage.

Rationale: The user explicitly requested React with TypeScript and a Node.js backend. PostgreSQL satisfies the requirement for a basic relational database to store events, descriptions, and attendance responses reliably.

Alternatives considered:
- WebSocket / SSE for real-time updates vs periodic polling. Chose simple polling every 3-5 seconds to keep implementation straightforward while meeting the requirement that active visitors see changes shortly after submission.
- SQLite / file-backed storage vs PostgreSQL. PostgreSQL is the better fit for a shared calendar with structured event data, response aggregation, and future growth.
- Single-page monolith vs separate frontend/backend. A separate frontend and backend keeps UI concerns isolated from API/database logic and matches the requested React + Node.js architecture.

Implications:
- The frontend will render a shared calendar view and call backend APIs for event CRUD and attendance responses.
- The backend will expose anonymous endpoints and validate event payloads before persisting to PostgreSQL.
- Attendance state updates will be aggregated at the event level and reflected to all visitors via refresh/polling.
