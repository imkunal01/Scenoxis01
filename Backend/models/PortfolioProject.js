import mongoose from 'mongoose'

const PortfolioProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, enum: ['web', 'design', 'video'] },
    description: { type: String, required: true, trim: true },
    tags: { type: [String], default: [] },
    year: { type: String, trim: true },
    image: { type: String, trim: true },
    embedSrc: { type: String, trim: true },
    externalUrl: { type: String, trim: true },
  },
  { timestamps: true }
)

export default mongoose.model('PortfolioProject', PortfolioProjectSchema)