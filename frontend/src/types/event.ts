export type ResponseSummary = {
  going: number
  notGoing: number
  tentative: number
  requestNewTime: number
}

export type EventItem = {
  id: string
  title: string
  description?: string | null
  scheduledAt: string
  createdAt: string
  updatedAt: string
  responseSummary: ResponseSummary
}
