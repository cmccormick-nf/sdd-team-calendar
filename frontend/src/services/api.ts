import { EventItem } from '../types/event'
import { ResponsePayload } from '../types/response'

const baseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api'

const jsonHeaders = {
  'Content-Type': 'application/json',
}

export const fetchEvents = async (): Promise<EventItem[]> => {
  const response = await fetch(`${baseUrl}/events`)
  if (!response.ok) {
    throw new Error('Failed to load events')
  }
  return response.json()
}

export const createEvent = async (payload: {
  title: string
  description?: string
  scheduledAt: string
}): Promise<EventItem> => {
  const response = await fetch(`${baseUrl}/events`, {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify(payload),
  })
  if (!response.ok) {
    throw new Error('Unable to create event')
  }
  return response.json()
}

export const fetchEventById = async (id: string): Promise<EventItem> => {
  const response = await fetch(`${baseUrl}/events/${id}`)
  if (!response.ok) {
    throw new Error('Unable to load event detail')
  }
  return response.json()
}

export const submitResponse = async (
  eventId: string,
  payload: ResponsePayload,
): Promise<{ responseSummary: EventItem['responseSummary'] }> => {
  const response = await fetch(`${baseUrl}/events/${eventId}/responses`, {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify(payload),
  })
  if (!response.ok) {
    throw new Error('Unable to submit response')
  }
  return response.json()
}
