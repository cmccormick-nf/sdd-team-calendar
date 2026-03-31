# Data Model

## Entities

### Event
- `id` (UUID, primary key)
- `title` (string, required)
- `description` (string, optional)
- `scheduled_at` (timestamp with time zone, required)
- `created_at` (timestamp with time zone, default now)
- `updated_at` (timestamp with time zone, default now)

### AttendanceResponse
- `id` (UUID, primary key)
- `event_id` (UUID, foreign key → Event.id)
- `client_token` (string, optional): anonymous local session identifier stored in browser localStorage
- `response` (enum, required): `going`, `not_going`, `tentative`, `request_new_time`
- `requested_time` (timestamp with time zone, optional)
- `created_at` (timestamp with time zone, default now)
- `updated_at` (timestamp with time zone, default now)

## Relationships
- One `Event` has many `AttendanceResponse` records.
- `AttendanceResponse.event_id` references `Event.id`.

## Validation rules
- `Event.title` must be present and non-empty.
- `Event.scheduled_at` must be a valid date/time.
- `AttendanceResponse.response` must be one of `going`, `not_going`, `tentative`, or `request_new_time`.
- If `AttendanceResponse.response` is `request_new_time`, then `requested_time` should be provided.
- `client_token` is optional and anonymous; it is used only to support response updates from the same browser session.

## Event state and derived data
- An event starts with zero responses.
- Each attendance response contributes to a current event summary.
- The frontend can compute aggregated counts: going, not going, tentative, and pending new time requests.
- The event detail view may show the most recent request time or a count of new-time requests.

## Storage strategy
- Use PostgreSQL tables for `events` and `attendance_responses`.
- Add indexes on `events.scheduled_at` and `attendance_responses.event_id` for efficient reads.
- Optionally store a generated anonymous `client_token` to let the same browser update its prior response without requiring login.
