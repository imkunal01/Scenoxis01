import express from 'express'
import PortfolioProject from '../models/PortfolioProject.js'

const router = express.Router()

router.get('/portfolio', async (req, res) => {
  try {
    const items = await PortfolioProject.find().sort({ createdAt: -1 })
    return res.json({ success: true, data: items })
  } catch (e) {
    return res.status(500).json({ success: false })
  }
})

export default router