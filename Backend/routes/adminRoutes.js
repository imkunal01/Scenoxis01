import express from 'express'
import jwt from 'jsonwebtoken'
import multer from 'multer'
import ContactSubmission from '../models/ContactSubmission.js'
import PortfolioProject from '../models/PortfolioProject.js'
import authMiddleware from '../middleware/authMiddleware.js'
import { uploadPortfolioImage } from '../services/cloudinaryService.js'

const router = express.Router()
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
})

const normalizeTags = (tags) => {
  if (Array.isArray(tags)) {
    return tags.map((tag) => String(tag).trim()).filter(Boolean)
  }
  if (typeof tags === 'string') {
    return tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)
  }
  return []
}

const buildProjectPayload = (body = {}) => ({
  title: body.title,
  category: body.category,
  description: body.description,
  tags: normalizeTags(body.tags),
  year: body.year,
  image: body.image,
  embedSrc: body.embedSrc,
  externalUrl: body.externalUrl,
})

router.post('/admin/login', (req, res) => {
  const { username, password } = req.body || {}
  const envUser = process.env.ADMIN_USERNAME
  const envPass = process.env.ADMIN_PASSWORD
  const secret = process.env.JWT_SECRET
  if (!envUser || !envPass || !secret) {
    return res.status(500).json({ success: false })
  }
  if (username === envUser && password === envPass) {
    const token = jwt.sign({ role: 'admin', username }, secret, { expiresIn: '7d' })
    return res.json({ success: true, token })
  }
  return res.status(401).json({ success: false })
})

router.get('/admin/forms', authMiddleware, async (req, res) => {
  try {
    const items = await ContactSubmission.find().sort({ createdAt: -1 })
    return res.json({ success: true, data: items })
  } catch (e) {
    return res.status(500).json({ success: false })
  }
})

router.get('/admin/forms/:id', authMiddleware, async (req, res) => {
  try {
    const item = await ContactSubmission.findById(req.params.id)
    if (!item) return res.status(404).json({ success: false })
    return res.json({ success: true, data: item })
  } catch (e) {
    return res.status(500).json({ success: false })
  }
})

router.delete('/admin/forms/:id', authMiddleware, async (req, res) => {
  try {
    const item = await ContactSubmission.findByIdAndDelete(req.params.id)
    if (!item) return res.status(404).json({ success: false })
    return res.json({ success: true })
  } catch (e) {
    return res.status(500).json({ success: false })
  }
})

router.post('/admin/portfolio/upload-image', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'Image file is required' })
    }

    if (!req.file.mimetype || !req.file.mimetype.startsWith('image/')) {
      return res.status(400).json({ success: false, error: 'Only image files are allowed' })
    }

    const result = await uploadPortfolioImage(req.file.buffer, req.file.originalname)

    return res.json({
      success: true,
      data: {
        url: result.secureUrl,
        publicId: result.publicId,
      },
    })
  } catch (e) {
    return res.status(500).json({ success: false, error: 'Image upload failed' })
  }
})

router.get('/admin/portfolio', authMiddleware, async (req, res) => {
  try {
    const items = await PortfolioProject.find().sort({ createdAt: -1 })
    return res.json({ success: true, data: items })
  } catch (e) {
    return res.status(500).json({ success: false })
  }
})

router.post('/admin/portfolio', authMiddleware, async (req, res) => {
  try {
    const payload = buildProjectPayload(req.body)
    if (!payload.title || !payload.category || !payload.description) {
      return res.status(400).json({ success: false, error: 'Missing required fields' })
    }

    const item = await PortfolioProject.create(payload)
    return res.status(201).json({ success: true, data: item })
  } catch (e) {
    return res.status(500).json({ success: false })
  }
})

router.put('/admin/portfolio/:id', authMiddleware, async (req, res) => {
  try {
    const payload = buildProjectPayload(req.body)
    if (!payload.title || !payload.category || !payload.description) {
      return res.status(400).json({ success: false, error: 'Missing required fields' })
    }

    const item = await PortfolioProject.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    })
    if (!item) return res.status(404).json({ success: false })
    return res.json({ success: true, data: item })
  } catch (e) {
    return res.status(500).json({ success: false })
  }
})

router.delete('/admin/portfolio/:id', authMiddleware, async (req, res) => {
  try {
    const item = await PortfolioProject.findByIdAndDelete(req.params.id)
    if (!item) return res.status(404).json({ success: false })
    return res.json({ success: true })
  } catch (e) {
    return res.status(500).json({ success: false })
  }
})

export default router
