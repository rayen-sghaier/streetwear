# DROPZONE Streetwear Store

DROPZONE is a full-stack streetwear e-commerce project with a dark premium storefront, database-backed ordering, phone notifications, and a protected admin dashboard for product management.

## Stack

- Frontend: Next.js 14 App Router, TypeScript, Tailwind CSS, Framer Motion
- Backend: Node.js, Express, TypeScript
- Database: MongoDB with Mongoose
- Auth: JWT admin sessions with bcrypt password verification
- Uploads: local `backend/uploads/products` folder via multer
- Ordering: database-backed order form with optional Telegram phone notifications

## Project Structure

```txt
frontend/
  src/app/                 Next.js pages
  src/components/          Storefront and admin UI
  src/lib/api.ts           API and image helpers
  src/data/                Fallback products for local UI preview
backend/
  src/controllers/         Auth and product handlers
  src/models/              Mongoose models
  src/routes/              API routes
  src/middleware/          JWT auth, uploads, errors
  src/seeds/               Sample product seeder
```

## Environment Variables

Copy `.env.example` into `backend/.env` and `frontend/.env.local`, then adjust values.

Backend:

```env
MONGODB_URL=mongodb+srv://YOUR_USER:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/dropzone?retryWrites=true&w=majority
MONGODB_DB_NAME=dropzone
DNS_SERVERS=1.1.1.1,8.8.8.8
ALLOW_JSON_FALLBACK=false
JWT_SECRET=replace-with-a-long-random-secret
ADMIN_EMAIL=admin@dropzone.local
ADMIN_PASSWORD=change-this-password
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
FRONTEND_URL=http://localhost:3000
SERVER_PUBLIC_URL=http://localhost:5000
PORT=5000
```

Frontend:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Run Locally

```bash
npm install
npm run seed
npm run dev
```

This project expects MongoDB Atlas or another remote MongoDB URL in `backend/.env`. The local JSON fallback is disabled by default. For temporary offline UI testing only, set `ALLOW_JSON_FALLBACK=true`.

## MongoDB Atlas Setup

1. Create a MongoDB Atlas project and cluster.
2. Create a database user with username and password.
3. In Network Access, allow your current IP address. For quick development you can allow `0.0.0.0/0`, but restrict it before production.
4. Copy the Node.js connection string and put it in `backend/.env` as `MONGODB_URL`.
5. Keep the database name in the URL, for example `/dropzone`.
6. Restart the backend and run `npm run seed` once to insert starter products.

## Phone Notifications

Orders are always saved in MongoDB. To receive a phone notification when a new order arrives, connect Telegram:

1. Open Telegram and message `@BotFather`.
2. Send `/newbot` and follow the steps.
3. Copy the bot token into `backend/.env` as `TELEGRAM_BOT_TOKEN`.
4. Send one message to your new bot from your phone.
5. Visit `https://api.telegram.org/botYOUR_TOKEN/getUpdates` in your browser.
6. Copy your numeric `chat.id` into `backend/.env` as `TELEGRAM_CHAT_ID`.
7. Restart the backend.

If Telegram variables are empty, orders still save in MongoDB and show in the admin dashboard, but no phone notification is sent.

Open:

- Storefront: `http://localhost:3000`
- API health: `http://localhost:5000/api/health`
- Admin login: `http://localhost:3000/admin/login`

Use the `ADMIN_EMAIL` and `ADMIN_PASSWORD` from your backend environment file.

## API Overview

- `POST /api/auth/login` returns an admin JWT
- `GET /api/auth/me` verifies the admin JWT
- `GET /api/products` lists products with optional filters
- `GET /api/products/:idOrSlug` returns one product
- `POST /api/products` creates a product, admin only
- `PUT /api/products/:id` updates a product, admin only
- `DELETE /api/products/:id` deletes a product, admin only
- `POST /api/orders` creates a customer order
- `GET /api/orders` lists orders, admin only
- `PATCH /api/orders/:id/status` updates order status, admin only

For create/update requests, send `multipart/form-data` with fields:

- `name`
- `price`
- `description`
- `category`
- `sizes`
- `colors`
- `stockStatus`
- `isNewDrop`
- `isFeatured`
- `images`

## Deployment Notes

- Use MongoDB Atlas or a managed MongoDB instance for production.
- Set a strong `JWT_SECRET` and admin password.
- For persistent production image storage, replace local uploads with Cloudinary or another object store.
- Set `NEXT_PUBLIC_API_URL` to the deployed API URL and `FRONTEND_URL` to the deployed storefront URL.
