# Tasks: Joint Team Calendar

**Input**: Design documents from `/specs/001-team-calendar/`
**Prerequisites**: `plan.md`, `spec.md`, `data-model.md`, `contracts/api.md`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the frontend/backend project structure, configuration, and base files.

- [X] T001 Create `backend/` and `frontend/` directories according to the implementation plan
- [X] T002 Initialize `backend/package.json` with Express, pg, cors, dotenv, TypeScript, and dev dependencies
- [X] T003 Initialize `frontend/package.json` with React, React DOM, Vite, TypeScript, and dev dependencies
- [X] T004 Create `backend/tsconfig.json` and `frontend/tsconfig.json` for TypeScript compilation
- [X] T005 Create `backend/.env.example` and `frontend/.env.example` for configuration guidance
- [X] T006 Create `backend/src/server.ts`, `backend/src/routes/events.ts`, and `backend/src/routes/responses.ts`
- [X] T007 Create `frontend/src/App.tsx`, `frontend/src/main.tsx`, `frontend/src/services/api.ts`, and `frontend/src/types/event.ts`
- [X] T008 Create `frontend/src/components/CalendarView.tsx`, `frontend/src/components/EventForm.tsx`, and `frontend/src/components/EventDialog.tsx`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build the shared backend and frontend foundation that all stories depend on.

- [X] T009 [P] Implement PostgreSQL connection setup in `backend/src/db/index.ts`
- [X] T010 [P] Define the `Event` model in `backend/src/models/event.ts`
- [X] T011 [P] Define the `AttendanceResponse` model in `backend/src/models/response.ts`
- [X] T012 Create migration files in `backend/migrations/` for `events` and `attendance_responses`
- [X] T013 [P] Configure Express middleware and CORS in `backend/src/server.ts`
- [X] T014 [P] Add shared API error handling and JSON validation middleware in `backend/src/server.ts`
- [X] T015 Implement event service helpers in `backend/src/services/event-service.ts`
- [X] T016 Implement response service helpers in `backend/src/services/response-service.ts`
- [X] T017 [P] Add shared frontend types in `frontend/src/types/response.ts`
- [X] T018 [P] Add base API client methods in `frontend/src/services/api.ts` for `GET /api/events` and `POST /api/events`
- [X] T019 [P] Add frontend configuration for the backend base URL in `frontend/src/services/api.ts`

---

## Phase 3: User Story 1 - Add and share events (Priority: P1) 🎯 MVP

**Goal**: Allow any visitor to create a new event and see it appear on the shared calendar.

**Independent Test**: Create a new event in the UI and verify it appears in the calendar after refresh or in another browser.

### Implementation for User Story 1

- [X] T020 [P] [US1] Implement `GET /api/events` in `backend/src/routes/events.ts`
- [X] T021 [P] [US1] Implement `POST /api/events` in `backend/src/routes/events.ts`
- [X] T022 [US1] Add event validation for title and scheduled date/time in `backend/src/routes/events.ts`
- [X] T023 [US1] Implement event creation helper in `backend/src/services/event-service.ts`
- [X] T024 [US1] Implement event list fetching in `frontend/src/services/api.ts`
- [X] T025 [US1] Render the shared calendar list in `frontend/src/components/CalendarView.tsx`
- [X] T026 [US1] Create the new event form in `frontend/src/components/EventForm.tsx`
- [X] T027 [US1] Wire event creation submission from `frontend/src/components/EventForm.tsx` to `frontend/src/services/api.ts`
- [X] T028 [US1] Display newly added events immediately after creation in `frontend/src/App.tsx`
- [X] T029 [US1] Add client-side validation for title and scheduledAt in `frontend/src/components/EventForm.tsx`

---

## Phase 4: User Story 2 - RSVP attendance and time requests (Priority: P2)

**Goal**: Let any visitor open an event and choose Going, Not Going, Tentative, or request a new time.

**Independent Test**: Submit an attendance response for an event and confirm the updated state is visible to another visitor.

### Implementation for User Story 2

- [X] T030 [P] [US2] Implement `POST /api/events/:id/responses` in `backend/src/routes/responses.ts`
- [X] T031 [US2] Add response validation in `backend/src/routes/responses.ts`
- [X] T032 [US2] Implement response aggregation logic in `backend/src/services/response-service.ts`
- [X] T033 [US2] Implement `GET /api/events/:id` for event detail display in `backend/src/routes/events.ts`
- [X] T034 [P] [US2] Add an event detail dialog component in `frontend/src/components/EventDialog.tsx`
- [X] T035 [US2] Add RSVP controls and request new time options in `frontend/src/components/EventDialog.tsx`
- [X] T036 [US2] Add response submission calls to `frontend/src/services/api.ts`
- [X] T037 [US2] Display current response summary in `frontend/src/components/EventDialog.tsx`
- [X] T038 [US2] Update event detail display in `frontend/src/components/CalendarView.tsx` to open `EventDialog.tsx`
- [X] T052 [US2] Add near-real-time event refresh support in `frontend/src/App.tsx` and `frontend/src/services/api.ts` so active visitors see new events and participation updates within 5 seconds.

---

## Phase 5: User Story 3 - Browse without login (Priority: P3)

**Goal**: Ensure visitors can use the shared calendar without authentication or sign-in.

**Independent Test**: Open the calendar in a fresh browser session and confirm no login is required while events remain visible.

### Implementation for User Story 3

- [X] T039 [US3] Confirm `backend/src/server.ts` does not require authentication headers for calendar endpoints
- [X] T040 [US3] Confirm `frontend/src/App.tsx` loads the shared calendar page without a login flow
- [X] T041 [US3] Add anonymous client token storage in `frontend/src/services/api.ts` to support response updates without accounts
- [X] T042 [US3] Add a public access note to `frontend/src/components/CalendarView.tsx`
- [X] T043 [US3] Add browser refresh consistency for attendance state in `frontend/src/components/EventDialog.tsx`
- [X] T044 [US3] Add a fallback message in `frontend/src/components/EventDialog.tsx` for anonymous responses when no identity is available

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Finalize the feature, ensure consistency, and document the implementation.

- [X] T045 [P] Add backend environment configuration loading in `backend/src/server.ts`
- [X] T046 [P] Add frontend API base URL environment support in `frontend/src/services/api.ts`
- [X] T047 [P] Add shared styles for `CalendarView`, `EventForm`, and `EventDialog` in `frontend/src/styles/`
- [X] T048 [P] Update `specs/001-team-calendar/quickstart.md` with the actual run and verification steps
- [X] T049 [P] Add README or developer notes in `specs/001-team-calendar/` describing how to start frontend, backend, and database
- [X] T050 [P] Validate database migrations in `backend/migrations/` and ensure the schema matches `data-model.md`
- [X] T051 [P] Review `contracts/api.md` and align backend routes in `backend/src/routes/` with the contract

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (Phase 1) must finish before Foundational (Phase 2) begins.
- Foundational (Phase 2) must finish before any User Story phases begin.
- User Story phases can begin after Phase 2 completes; they are independent by priority.
- Polish (Phase 6) depends on completion of all desired User Story phases.

### User Story Dependencies

- User Story 1 (P1) is the MVP and should be implemented first.
- User Story 2 (P2) adds RSVP support and may reuse User Story 1 event data.
- User Story 3 (P3) confirms anonymous browsing and should be validated after the core feature exists.

### Parallel Opportunities

- `T009`, `T010`, `T011`, `T015`, `T017`, and `T018` can run in parallel during Phase 2.
- `T020`–`T029` are the core User Story 1 tasks and can be split across frontend and backend workstreams.
- `T030`, `T031`, `T032`, `T034`, and `T036` can proceed in parallel for RSVP support.
- `T045`–`T051` are cross-cutting and can be executed in parallel once implementation is in place.

## Implementation Strategy

### MVP First

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Deliver User Story 1 (Phase 3) as the first working increment
4. Validate event creation and shared visibility independently
5. Continue with User Story 2 and User Story 3 afterward

### Incremental Delivery

- Phase 1 + Phase 2 → foundation ready
- Phase 3 → MVP shared event creation
- Phase 4 → RSVP and request-new-time support
- Phase 5 → anonymous browsing and public access validation
- Phase 6 → polish, documentation, and contract alignment
