import { pool } from '../db/index.js'
import { ResponsePayload } from '../models/response.js'
import { ResponseSummary } from '../models/event.js'

const summaryFromRow = (row: any): ResponseSummary => ({
  going: Number(row.going_count ?? 0),
  notGoing: Number(row.not_going_count ?? 0),
  tentative: Number(row.tentative_count ?? 0),
  requestNewTime: Number(row.request_new_time_count ?? 0),
})

export const submitResponse = async (
  eventId: string,
  payload: ResponsePayload,
): Promise<ResponseSummary> => {
  if (payload.clientToken) {
    const updateQuery = `
      UPDATE attendance_responses
      SET response = $1,
          requested_time = $2,
          updated_at = now()
      WHERE event_id = $3
        AND client_token = $4
      RETURNING id
    `
    const updateResult = await pool.query(updateQuery, [
      payload.response,
      payload.requestedTime ?? null,
      eventId,
      payload.clientToken,
    ])
    if ((updateResult.rowCount ?? 0) > 0) {
      return getEventSummary(eventId)
    }
  }

  const insertQuery = `
    INSERT INTO attendance_responses (event_id, client_token, response, requested_time)
    VALUES ($1, $2, $3, $4)
  `
  await pool.query(insertQuery, [
    eventId,
    payload.clientToken ?? null,
    payload.response,
    payload.requestedTime ?? null,
  ])

  return getEventSummary(eventId)
}

export const getEventSummary = async (eventId: string): Promise<ResponseSummary> => {
  const query = `
    SELECT
      COALESCE(SUM((response = 'going')::int), 0) AS going_count,
      COALESCE(SUM((response = 'not_going')::int), 0) AS not_going_count,
      COALESCE(SUM((response = 'tentative')::int), 0) AS tentative_count,
      COALESCE(SUM((response = 'request_new_time')::int), 0) AS request_new_time_count
    FROM attendance_responses
    WHERE event_id = $1
  `
  const result = await pool.query(query, [eventId])
  return summaryFromRow(result.rows[0] ?? {})
}
