import './config/env.js'
import express from 'express'
import contactRoutes from './routes/contactRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import portfolioRoutes from './routes/portfolioRoutes.js'
import { createCorsConfig } from './config/cors.js'
import logger from './config/logger.js'
import requestLogger from './middleware/requestLogger.js'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'

const app = express()

app.use(requestLogger)
app.use(helmet())
app.use(
  rateLimit({
    windowMs: process.env.RATE_LIMIT_WINDOW_MS ? parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) : 60 * 1000,
    max: process.env.RATE_LIMIT_MAX ? parseInt(process.env.RATE_LIMIT_MAX, 10) : 100,
    standardHeaders: true,
    legacyHeaders: false,
  })
)
app.use(express.json())
app.use(createCorsConfig())

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api', contactRoutes)
app.use('/api', portfolioRoutes)
app.use('/', adminRoutes)

app.use((err, req, res, next) => {
  const status = err.status || 500
  logger.error('Unhandled error', { id: req.id, status, message: err.message })
  res.status(status).json({ success: false })
})

export default app
