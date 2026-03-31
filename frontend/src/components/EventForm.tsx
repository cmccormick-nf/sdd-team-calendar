import { FormEvent, useState } from 'react'

type EventFormProps = {
  onCreate: (eventData: { title: string; description?: string; scheduledAt: string }) => Promise<void>
}

export const EventForm = ({ onCreate }: EventFormProps) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [scheduledAt, setScheduledAt] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!title.trim() || !scheduledAt) {
      setError('Title and date/time are required.')
      return
    }

    setError('')
    setIsSubmitting(true)
    try {
      const scheduled = new Date(scheduledAt)
      await onCreate({
        title: title.trim(),
        description: description.trim() || undefined,
        scheduledAt: scheduled.toISOString(),
      })
      setTitle('')
      setDescription('')
      setScheduledAt('')
    } catch (err) {
      setError('Unable to add event. Please try again.')
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="event-form">
      <label>
        Title
        <input value={title} onChange={(event) => setTitle(event.target.value)} required />
      </label>
      <label>
        Description
        <textarea value={description} onChange={(event) => setDescription(event.target.value)} />
      </label>
      <label>
        Scheduled date/time
        <input
          type="datetime-local"
          value={scheduledAt}
          onChange={(event) => setScheduledAt(event.target.value)}
          required
        />
      </label>
      {error && <p className="form-error">{error}</p>}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Adding…' : 'Add Event'}
      </button>
    </form>
  )
}
