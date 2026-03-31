import { useEffect, useMemo, useState } from 'react'
import { EventItem } from './types/event'
import { fetchEvents, createEvent, fetchEventById, submitResponse } from './services/api'
import { EventForm } from './components/EventForm'
import { CalendarView } from './components/CalendarView'
import { EventDialog } from './components/EventDialog'

const buildClientToken = () => {
  const stored = localStorage.getItem('team-calendar-client-token')
  if (stored) return stored
  const token = crypto.randomUUID()
  localStorage.setItem('team-calendar-client-token', token)
  return token
}

const REFRESH_MS = 5000

function App() {
  const [events, setEvents] = useState<EventItem[]>([])
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const clientToken = useMemo(() => buildClientToken(), [])

  const reloadEvents = async () => {
    setIsLoading(true)
    try {
      const data = await fetchEvents()
      setEvents(data)
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    reloadEvents()
    const interval = window.setInterval(reloadEvents, REFRESH_MS)
    return () => window.clearInterval(interval)
  }, [])

  const handleEventCreated = async (eventData: { title: string; description?: string; scheduledAt: string }) => {
    const created = await createEvent(eventData)
    setEvents((current) => [...current, created].sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt)))
  }

  const handleSelectEvent = async (eventId: string) => {
    const event = await fetchEventById(eventId)
    setSelectedEvent(event)
  }

  const handleDialogClose = () => setSelectedEvent(null)

  const handleResponseSubmit = async (eventId: string, response: string, requestedTime?: string) => {
    const payload = {
      response: response as 'going' | 'not_going' | 'tentative' | 'request_new_time',
      clientToken,
      requestedTime,
    }
    const result = await submitResponse(eventId, payload)
    setEvents((current) =>
      current.map((event) =>
        event.id === eventId ? { ...event, responseSummary: result.responseSummary } : event,
      ),
    )
    if (selectedEvent?.id === eventId) {
      setSelectedEvent({ ...selectedEvent, responseSummary: result.responseSummary })
    }
  }

  return (
    <div className="app-shell">
      <header>
        <h1>Team Calendar</h1>
        <p>Shared event planning without login. Create events, RSVP, or request a new time.</p>
      </header>

      <main>
        <section className="panel">
          <h2>Add a new meeting</h2>
          <EventForm onCreate={handleEventCreated} />
        </section>

        <section className="panel">
          <h2>Shared calendar</h2>
          <CalendarView events={events} loading={isLoading} onSelectEvent={handleSelectEvent} />
        </section>
      </main>

      {selectedEvent && (
        <EventDialog
          event={selectedEvent}
          onClose={handleDialogClose}
          onSubmit={handleResponseSubmit}
        />
      )}
    </div>
  )
}

export default App
