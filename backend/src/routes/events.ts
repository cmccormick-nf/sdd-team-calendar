import express, { Request, Response } from 'express'
import { z } from 'zod'
import { createEvent, getAllEvents, getEventById } from '../services/event-service.js'

const router = express.Router()

const createEventSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  scheduledAt: z.string().refine((value: string) => !Number.isNaN(Date.parse(value)), {
    message: 'scheduledAt must be a valid ISO date string',
  }),
})

router.get('/', async (req: Request, res: Response) => {
  try {
    const events = await getAllEvents()
    return res.json(events)
  } catch (error: unknown) {
    console.error('GET /api/events error', error)
    return res.status(500).json({ error: 'Unable to fetch events' })
  }
})

router.post('/', async (req: Request, res: Response) => {
  try {
    const parsed = createEventSchema.parse(req.body)
    const event = await createEvent(parsed)
    return res.status(201).json(event)
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation failed', issues: error.issues })
    }
    console.error('POST /api/events error', error)
    return res.status(500).json({ error: 'Unable to create event' })
  }
})

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const event = await getEventById(req.params.id)
    if (!event) {
      return res.status(404).json({ error: 'Event not found' })
    }
    return res.json(event)
  } catch (error: unknown) {
    console.error('GET /api/events/:id error', error)
    return res.status(500).json({ error: 'Unable to fetch event' })
  }
})

export default router
