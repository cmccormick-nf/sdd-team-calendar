export type ResponseRow = {
  id: string
  event_id: string
  client_token: string | null
  response: 'going' | 'not_going' | 'tentative' | 'request_new_time'
  requested_time: string | null
  created_at: string
  updated_at: string
}

export type ResponsePayload = {
  response: 'going' | 'not_going' | 'tentative' | 'request_new_time'
  clientToken?: string
  requestedTime?: string
}
