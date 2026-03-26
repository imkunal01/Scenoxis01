import crypto from 'crypto'
import logger from '../config/logger.js'

export default function requestLogger(req, res, next) {
  const id = crypto.randomUUID()
  req.id = id
  const start = process.hrtime.bigint()

  res.on('finish', () => {
    if (res.statusCode < 400) {
      return
    }

    const durationMs = Number((process.hrtime.bigint() - start) / 1000000n)
    const level = res.statusCode >= 500 ? 'error' : 'warn'

    logger.log(level, 'Request failed', {
      id,
      method: req.method,
      url: req.originalUrl || req.url,
      status: res.statusCode,
      durationMs,
      length: res.getHeader('content-length') || 0,
      ip: req.ip,
    })
  })

  next()
}

