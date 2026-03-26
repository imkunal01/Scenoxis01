import cors from "cors";

export function createCorsConfig() {
  const allowAll = String(process.env.CORS_ALLOW_ALL || '').toLowerCase() === 'true'
  const originEnv = process.env.CORS_ORIGIN || ''
  const origins = originEnv.split(',').map((o) => o.trim()).filter(Boolean)
  return cors({
    origin: allowAll ? true : origins.length ? origins : false,
    methods: ["GET", "POST", "DELETE", "PUT", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  });
}
