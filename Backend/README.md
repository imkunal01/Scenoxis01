# Scenox Backend

## Overview
- Standalone Node.js + Express + MongoDB backend.
- Stores contact form submissions.
- Sends contact emails via Brevo (admin notification + user acknowledgement).
- Provides admin authentication and form management APIs.

## Setup
- Install dependencies:
  - `npm install`
- Start MongoDB locally:
  - `mongod --dbpath <your-db-path>`
- Configure `.env`:
  - `PORT=5000`
  - `NODE_ENV=development`
  - `MONGO_URI=mongodb://127.0.0.1:27017/scenox`
  - `JWT_SECRET=change_me`
  - `ADMIN_USERNAME=admin`
  - `ADMIN_PASSWORD=admin`
  - `BREVO_API_KEY=your_brevo_api_key`
  - `BREVO_SENDER_EMAIL=your_verified_sender@domain.com`
  - `BREVO_SENDER_NAME=Scenox`
  - `CONTACT_RECEIVER_EMAIL=your_inbox@domain.com`
  - `CLOUDINARY_CLOUD_NAME=your_cloud_name`
  - `CLOUDINARY_API_KEY=your_api_key`
  - `CLOUDINARY_API_SECRET=your_api_secret`
  - `BREVO_BASE_URL=https://api.brevo.com` (optional)
  - `CORS_ORIGIN=http://localhost:5173`
  - `RATE_LIMIT_WINDOW_MS=60000`
  - `RATE_LIMIT_MAX=100`

## Run
- `npm run dev` — start with nodemon
- `npm run start` — start with node
- `npm run test` — run backend tests

## API Endpoints
- `GET /health`
- `POST /api/contact`
- `GET /api/portfolio`
- `POST /admin/login`
- `GET /admin/forms` (auth required)
- `GET /admin/forms/:id` (auth required)
- `DELETE /admin/forms/:id` (auth required)
- `POST /admin/portfolio/upload-image` (auth required, multipart field: `image`)
- `GET /admin/portfolio` (auth required)
- `POST /admin/portfolio` (auth required)
- `PUT /admin/portfolio/:id` (auth required)
- `DELETE /admin/portfolio/:id` (auth required)

## Security
- Helmet headers enabled
- Rate limiting enabled
- CORS allowlist via `CORS_ORIGIN`
- JWT-protected admin routes

## Contact Email Flow
- User submits `POST /api/contact`
- Backend stores submission in MongoDB
- Backend sends Brevo email to `CONTACT_RECEIVER_EMAIL` with submission details
- Backend sends acknowledgment email to the user
