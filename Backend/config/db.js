import mongoose from 'mongoose'
import logger from './logger.js'

export async function connectDB() {
  if (process.env.NODE_ENV === 'test') {
    return
  }

  const uri = process.env.MONGO_URI
  if (!uri) {
    throw new Error('MONGO_URI not set')
  }

  try {
    await mongoose.connect(uri)
    logger.info('MongoDB connected')
  } catch (err) {
    logger.error('MongoDB connection error', { message: err.message })
    throw err
  }
}
