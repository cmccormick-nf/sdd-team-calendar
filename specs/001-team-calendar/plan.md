# Implementation Plan: Joint Team Calendar

**Branch**: `001-team-calendar` | **Date**: 31 March 2026 | **Spec**: `/specs/001-team-calendar/spec.md`
**Input**: Feature specification from `/specs/001-team-calendar/spec.md`

## Summary

Build a lightweight shared calendar web application using React + TypeScript for the frontend, a Node.js backend, and PostgreSQL for persistent storage. The app will let anonymous visitors create meeting events, view the shared team calendar, and submit attendance states or new time requests without signing in.

## Technical Context

**Language/Version**: TypeScript on frontend and backend; Node.js 20+ runtime
**Primary Dependencies**: React, React DOM, Vite, TypeScript, Express, pg, cors, dotenv, zod (or joi) for validation
**Storage**: PostgreSQL for events and attendance responses
**Testing**: Vitest + React Testing Library for frontend; Vitest or Jest + supertest for backend
**Target Platform**: Browser web application with Node.js server
**Project Type**: Web application with separate frontend and backend services
**Performance Goals**: support a small team with sub-second event creation latency and event visibility for active visitors within 5 seconds
**Constraints**: no authentication, anonymous event creation/responses, shared public calendar, validation to prevent invalid events
**Scale/Scope**: small-team scheduling tool with a single shared collaborative calendar feed

## Constitution Check

The repository constitution currently contains placeholder content and does not define enforceable gates. No active constitutional constraints were identified, so planning continues based on the feature requirements.

## Project Structure

### Documentation (this feature)

```text
specs/001-team-calendar/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── contracts/
    └── api.md
```

### Source Code (designed structure)

```text
backend/
├── package.json
├── tsconfig.json
├── src/
│   ├── db/
│   │   └── index.ts
│   ├── models/
│   │   ├── event.ts
│   │   └── response.ts
│   ├── routes/
│   │   ├── events.ts
│   │   └── responses.ts
│   ├── services/
│   │   ├── event-service.ts
│   │   └── response-service.ts
│   └── server.ts
└── migrations/

frontend/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── components/
│   │   ├── CalendarView.tsx
│   │   ├── EventDialog.tsx
│   │   └── EventForm.tsx
│   ├── services/
│   │   └── api.ts
│   ├── types/
│   │   ├── event.ts
│   │   └── response.ts
│   └── styles/
└── public/
```

**Structure Decision**: Separate `frontend/` and `backend/` directories provide a clean fit for a React + Node.js application backed by PostgreSQL. This keeps UI and API concerns distinct while enabling shared TypeScript typings.

## Complexity Tracking

No constitution violations were identified because the repository constitution file is currently a placeholder.
