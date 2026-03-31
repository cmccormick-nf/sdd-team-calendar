import { FormEvent, useMemo, useState } from 'react'
import { EventItem } from '../types/event'
import { AttendanceResponse } from '../types/response'

type EventDialogProps = {
  event: EventItem
  onClose: () => void
  onSubmit: (eventId: string, response: AttendanceResponse, requestedTime?: string) => Promise<void>
}

const labelForResponse = (value: AttendanceResponse) => {
  switch (value) {
    case 'going':
      return 'Going'
    case 'not_going':
      return 'Not Going'
    case 'tentative':
      return 'Tentative'
    case 'request_new_time':
      return 'Request a New Time'
    default:
      return value
  }
}

export const EventDialog = ({ event, onClose, onSubmit }: EventDialogProps) => {
  const [response, setResponse] = useState<AttendanceResponse>('going')
  const [requestedTime, setRequestedTime] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const showRequestedTime = response === 'request_new_time'
  const summaryText = useMemo(
    () =>
      `Going: ${event.responseSummary.going}, Not Going: ${event.responseSummary.notGoing}, Tentative: ${event.responseSummary.tentative}, New Time Requests: ${event.responseSummary.requestNewTime}`,
    [event.responseSummary],
  )

  const handleSubmit = async (eventSubmit: FormEvent<HTMLFormElement>) => {
    eventSubmit.preventDefault()
    if (response === 'request_new_time' && !requestedTime) {
      setError('Please provide a requested time when asking for a new time.')
      return
    }

    setError('')
    setIsSubmitting(true)
    try {
      await onSubmit(event.id, response, requestedTime || undefined)
      onClose()
    } catch (err) {
      console.error(err)
      setError('Failed to submit your response. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div className="dialog-content" onClick={(event) => event.stopPropagation()}>
        <header>
          <h2>{event.title}</h2>
          <p>{new Date(event.scheduledAt).toLocaleString()}</p>
          <p>{event.description ?? 'No description'}</p>
          <p className="event-summary-text">{summaryText}</p>
          <p className="event-summary-text">Responses are anonymous and visible to all visitors.</p>
        </header>

        <form onSubmit={handleSubmit}>
          <fieldset>
            <legend>How do you want to respond?</legend>
            {(['going', 'not_going', 'tentative', 'request_new_time'] as AttendanceResponse[]).map((option) => (
              <label key={option} className="response-option">
                <input
                  type="radio"
                  name="attendance"
                  value={option}
                  checked={response === option}
                  onChange={() => setResponse(option)}
                />
                {labelForResponse(option)}
              </label>
            ))}
          </fieldset>

          {showRequestedTime && (
            <label>
              Suggested new time
              <input
                type="datetime-local"
                value={requestedTime}
                onChange={(event) => setRequestedTime(event.target.value)}
              />
            </label>
          )}

          {error && <p className="form-error">{error}</p>}
          <div className="dialog-actions">
            <button type="button" onClick={onClose} className="secondary">
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting…' : 'Submit Response'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
