export type AttendanceResponse = 'going' | 'not_going' | 'tentative' | 'request_new_time'

export type ResponsePayload = {
  response: AttendanceResponse
  clientToken?: string
  requestedTime?: string
}
