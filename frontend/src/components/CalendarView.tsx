import { EventItem } from '../types/event'

type CalendarViewProps = {
  events: EventItem[]
  loading: boolean
  onSelectEvent: (eventId: string) => void
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export const CalendarView = ({ events, loading, onSelectEvent }: CalendarViewProps) => {
  if (loading) {
    return <p>Loading calendar…</p>
  }

  if (events.length === 0) {
    return <p>No events yet. Add the first meeting to get started.</p>
  }

  return (
    <>
      <p className="public-note">Anyone can view and respond to events without logging in.</p>
      <div className="calendar-grid">
      {events.map((event) => (
        <article key={event.id} className="event-card" onClick={() => onSelectEvent(event.id)}>
          <div className="event-header">
            <h3>{event.title}</h3>
            <time>{formatDate(event.scheduledAt)}</time>
          </div>
          <p className="event-description">{event.description ?? 'No description provided.'}</p>
          <div className="event-summary">
            <span>Going: {event.responseSummary.going}</span>
            <span>Not Going: {event.responseSummary.notGoing}</span>
            <span>Tentative: {event.responseSummary.tentative}</span>
            <span>New Time: {event.responseSummary.requestNewTime}</span>
          </div>
        </article>
      ))}
    </div>
    </>
  )
}
