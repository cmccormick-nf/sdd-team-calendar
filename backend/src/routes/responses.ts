import express from 'express'
import { z } from 'zod'
import { eventExists } from '../services/event-service.js'
import { submitResponse } from '../services/response-service.js'

const router = express.Router()

const responseSchema = z.object({
  response: z.enum(['going', 'not_going', 'tentative', 'request_new_time']),
  clientToken: z.string().optional(),
  requestedTime: z.string().optional(),
}).superRefine((data, ctx) => {
  if (data.response === 'request_new_time' && !data.requestedTime) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'requestedTime is required when response is request_new_time',
      path: ['requestedTime'],
    })
  }
})

router.post('/:id/responses', async (req, res) => {
  try {
    const eventId = req.params.id
    if (!(await eventExists(eventId))) {
      return res.status(404).json({ error: 'Event not found' })
    }

    const parsed = responseSchema.parse(req.body)
    const summary = await submitResponse(eventId, parsed)
    return res.json({ responseSummary: summary })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation failed', issues: error.issues })
    }
    console.error('POST /api/events/:id/responses error', error)
    return res.status(500).json({ error: 'Unable to submit response' })
  }
})

export default router
