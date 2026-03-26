import { describe, it, expect, vi, beforeAll } from 'vitest'
import request from 'supertest'
import app from '../app.js'
import ContactSubmission from '../models/ContactSubmission.js'
import { sendContactAcknowledgementToUser, sendContactNotificationToAdmin } from '../services/brevoService.js'

vi.mock('../models/ContactSubmission.js', () => ({
  default: { create: vi.fn() },
}))

vi.mock('../services/brevoService.js', () => ({
  sendContactNotificationToAdmin: vi.fn(),
  sendContactAcknowledgementToUser: vi.fn(),
}))

beforeAll(() => {
  process.env.NODE_ENV = 'test'
  process.env.JWT_SECRET = 'testsecret'
})

describe('Contact submission', () => {
  it('health returns ok', async () => {
    const res = await request(app).get('/health')
    expect(res.status).toBe(200)
    expect(res.body.status).toBe('ok')
  })

  it('rejects missing fields', async () => {
    const res = await request(app).post('/api/contact').send({})
    expect(res.status).toBe(400)
    expect(res.body.success).toBe(false)
    expect(ContactSubmission.create).not.toHaveBeenCalled()
    expect(sendContactNotificationToAdmin).not.toHaveBeenCalled()
    expect(sendContactAcknowledgementToUser).not.toHaveBeenCalled()
  })

  it('accepts valid submission and sends admin/user emails', async () => {
    ContactSubmission.create.mockResolvedValue({ _id: '1' })
    sendContactNotificationToAdmin.mockResolvedValue({ messageId: 'admin-1' })
    sendContactAcknowledgementToUser.mockResolvedValue({ messageId: 'user-1' })

    const res = await request(app).post('/api/contact').send({
      name: 'Test User',
      email: 'user@example.com',
      company: 'Scenox',
      service: 'Web Development',
      message: 'Hello',
    })

    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)

    expect(ContactSubmission.create).toHaveBeenCalledWith({
      name: 'Test User',
      email: 'user@example.com',
      company: 'Scenox',
      service: 'Web Development',
      message: 'Hello',
    })
    expect(sendContactNotificationToAdmin).toHaveBeenCalledWith({
      name: 'Test User',
      email: 'user@example.com',
      company: 'Scenox',
      service: 'Web Development',
      message: 'Hello',
    })
    expect(sendContactAcknowledgementToUser).toHaveBeenCalledWith({
      name: 'Test User',
      email: 'user@example.com',
    })
  })
})
