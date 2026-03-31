CREATE TABLE IF NOT EXISTS attendance_responses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  client_token TEXT,
  response TEXT NOT NULL CHECK (response IN ('going', 'not_going', 'tentative', 'request_new_time')),
  requested_time TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS attendance_responses_event_id_idx ON attendance_responses (event_id);
CREATE INDEX IF NOT EXISTS attendance_responses_client_token_idx ON attendance_responses (client_token);
