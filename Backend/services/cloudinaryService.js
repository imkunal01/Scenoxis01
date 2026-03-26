import { v2 as cloudinary } from 'cloudinary'

let isConfigured = false

const ensureCloudinaryConfig = () => {
  if (isConfigured) return true

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME
  const apiKey = process.env.CLOUDINARY_API_KEY
  const apiSecret = process.env.CLOUDINARY_API_SECRET

  if (!cloudName || !apiKey || !apiSecret) {
    return false
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
  })

  isConfigured = true
  return true
}

const sanitizePublicIdPart = (name = 'portfolio-image') =>
  String(name)
    .toLowerCase()
    .replace(/\.[^/.]+$/, '')
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80) || 'portfolio-image'

export const uploadPortfolioImage = async (fileBuffer, originalName) => {
  if (!ensureCloudinaryConfig()) {
    const error = new Error('Cloudinary is not configured')
    error.status = 500
    throw error
  }

  const publicIdBase = sanitizePublicIdPart(originalName)

  const uploadResult = await new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: 'scenox/portfolio',
        resource_type: 'image',
        public_id: `${publicIdBase}-${Date.now()}`,
      },
      (error, result) => {
        if (error) return reject(error)
        return resolve(result)
      }
    )

    uploadStream.end(fileBuffer)
  })

  return {
    secureUrl: uploadResult.secure_url,
    publicId: uploadResult.public_id,
  }
}