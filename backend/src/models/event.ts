export type EventRow = {
  id: string
  title: string
  description: string | null
  scheduled_at: string
  created_at: string
  updated_at: string
}

export type EventPayload = {
  title: string
  description?: string
  scheduledAt: string
}

export type EventDetail = {
  id: string
  title: string
  description: string | null
  scheduledAt: string
  createdAt: string
  updatedAt: string
  responseSummary: ResponseSummary
}

export type ResponseSummary = {
  going: number
  notGoing: number
  tentative: number
  requestNewTime: number
}
