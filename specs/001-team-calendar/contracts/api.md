# API Contract

## Base path
`/api`

## Endpoints

### GET /api/events
Retrieve all calendar events with current response summaries.

Response:
```json
[
  {
    "id": "uuid",
    "title": "Team Standup",
    "description": "Discuss weekly progress",
    "scheduledAt": "2026-04-01T10:00:00Z",
    "responseSummary": {
      "going": 5,
      "notGoing": 1,
      "tentative": 2,
      "requestNewTime": 1
    },
    "createdAt": "2026-03-31T12:00:00Z",
    "updatedAt": "2026-03-31T12:10:00Z"
  }
]
```

### GET /api/events/:id
Retrieve a single event with its attendance responses or aggregated details.

Response:
```json
{
  "id": "uuid",
  "title": "Team Standup",
  "description": "Discuss weekly progress",
  "scheduledAt": "2026-04-01T10:00:00Z",
  "responseSummary": {
    "going": 5,
    "notGoing": 1,
    "tentative": 2,
    "requestNewTime": 1
  },
  "createdAt": "2026-03-31T12:00:00Z",
  "updatedAt": "2026-03-31T12:10:00Z"
}
```

### POST /api/events
Create a new calendar event.

Request body:
```json
{
  "title": "Planning Meeting",
  "description": "Review upcoming priorities",
  "scheduledAt": "2026-04-02T14:00:00Z"
}
```

Success response:
- `201 Created`
- Body: created event object

### POST /api/events/:id/responses
Submit or update an anonymous attendance response for an event.

Request body:
```json
{
  "response": "going",
  "clientToken": "optional-anonymous-token",
  "requestedTime": "2026-04-02T15:00:00Z"
}
```

Rules:
- `response` is required and must be one of: `going`, `not_going`, `tentative`, `request_new_time`.
- `clientToken` is optional. If provided, it allows the same browser session to update its previous answer.
- `requestedTime` is only required when `response` is `request_new_time`.

Success response:
- `200 OK`
- Body: updated event response summary

## Error Handling
- `400 Bad Request` for validation failures
- `404 Not Found` if the event does not exist

## Notes
- No authentication or login tokens are required.
- The API is anonymous by design and supports public event creation and response submission.
