import express from 'express'
import ContactSubmission from '../models/ContactSubmission.js'
import { sendContactAcknowledgementToUser, sendContactNotificationToAdmin } from '../services/brevoService.js'
import logger from '../config/logger.js'

const router = express.Router()

router.post('/contact', async (req, res) => {
  try {
    const { name, email, company, service, message } = req.body || {}
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: 'Missing required fields' })
    }

    const formattedMessage = String(message).trim()
    await ContactSubmission.create({ name, email, company, service, message: formattedMessage })

    await Promise.all([
      sendContactNotificationToAdmin({ name, email, company, service, message: formattedMessage }),
      sendContactAcknowledgementToUser({ name, email }),
    ])

    return res.json({ success: true, message: 'Form submitted successfully' })
  } catch (e) {
    logger.error('Contact submit error', { message: e.message })
    return res.status(500).json({ success: false })
  }
})

export default router
