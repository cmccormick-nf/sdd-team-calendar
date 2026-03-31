import { pool } from '../db/index.js'
import { EventDetail, EventPayload, ResponseSummary } from '../models/event.js'

const defaultSummary: ResponseSummary = {
  going: 0,
  notGoing: 0,
  tentative: 0,
  requestNewTime: 0,
}

const mapEventRow = (row: any, summary: ResponseSummary): EventDetail => ({
  id: row.id,
  title: row.title,
  description: row.description,
  scheduledAt: row.scheduled_at,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
  responseSummary: summary,
})

const summaryFromRow = (row: any): ResponseSummary => ({
  going: Number(row.going_count ?? 0),
  notGoing: Number(row.not_going_count ?? 0),
  tentative: Number(row.tentative_count ?? 0),
  requestNewTime: Number(row.request_new_time_count ?? 0),
})

export const getAllEvents = async (): Promise<EventDetail[]> => {
  const query = `
    SELECT
      e.id,
      e.title,
      e.description,
      e.scheduled_at,
      e.created_at,
      e.updated_at,
      COALESCE(SUM((r.response = 'going')::int), 0) AS going_count,
      COALESCE(SUM((r.response = 'not_going')::int), 0) AS not_going_count,
      COALESCE(SUM((r.response = 'tentative')::int), 0) AS tentative_count,
      COALESCE(SUM((r.response = 'request_new_time')::int), 0) AS request_new_time_count
    FROM events e
    LEFT JOIN attendance_responses r ON r.event_id = e.id
    GROUP BY e.id
    ORDER BY e.scheduled_at ASC
  `

  const result = await pool.query(query)
  return result.rows.map((row: any) => mapEventRow(row, summaryFromRow(row)))
}

export const createEvent = async (payload: EventPayload): Promise<EventDetail> => {
  const query = `
    INSERT INTO events (title, description, scheduled_at)
    VALUES ($1, $2, $3)
    RETURNING id, title, description, scheduled_at, created_at, updated_at
  `
  const result = await pool.query(query, [payload.title, payload.description ?? null, payload.scheduledAt])
  return mapEventRow(result.rows[0], defaultSummary)
}

export const getEventById = async (id: string): Promise<EventDetail | null> => {
  const query = `
    SELECT
      e.id,
      e.title,
      e.description,
      e.scheduled_at,
      e.created_at,
      e.updated_at,
      COALESCE(SUM((r.response = 'going')::int), 0) AS going_count,
      COALESCE(SUM((r.response = 'not_going')::int), 0) AS not_going_count,
      COALESCE(SUM((r.response = 'tentative')::int), 0) AS tentative_count,
      COALESCE(SUM((r.response = 'request_new_time')::int), 0) AS request_new_time_count
    FROM events e
    LEFT JOIN attendance_responses r ON r.event_id = e.id
    WHERE e.id = $1
    GROUP BY e.id
  `
  const result = await pool.query(query, [id])

  if (result.rowCount === 0) {
    return null
  }

  return mapEventRow(result.rows[0], summaryFromRow(result.rows[0]))
}

export const eventExists = async (id: string): Promise<boolean> => {
  const result = await pool.query('SELECT 1 FROM events WHERE id = $1 LIMIT 1', [id])
  return (result.rowCount ?? 0) > 0
}
