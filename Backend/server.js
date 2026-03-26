import logger from './config/logger.js'
import app from './app.js'
import { connectDB } from './config/db.js'

const port = process.env.PORT
if (!port) {
  throw new Error('PORT environment variable is required')
}

async function startServer() {
  try {
    await connectDB()
    app.listen(port, () => {
      logger.info(`Server running on port ${port}`)
    })
  } catch (err) {
    logger.error('Server startup failed', { message: err.message })
    process.exit(1)
  }
}

startServer()
