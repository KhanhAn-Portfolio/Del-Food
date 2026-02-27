# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Start development server with auto-reload
npm run server
# equivalent to: nodemon server.js
```

The server runs on **port 4000**. There are no test scripts or lint scripts defined.

## Environment Setup

Requires a `.env` file in the project root with:
```
JWT_SECRET=...
STRIPE_SECRET_KEY=...
MONGO_URI=...
```

## Architecture Overview

This is a Node.js/Express REST API backend for a food delivery app. It uses ES modules (`"type": "module"` in package.json), so all imports use `import`/`export` syntax.

**Tech stack:** Express v5, MongoDB Atlas via Mongoose, JWT auth, Stripe payments, Multer for image uploads.

### Request Flow

1. `server.js` — registers middleware (CORS, `express.json()`), mounts routers, serves static uploads at `/images`
2. `routes/` — defines endpoints; protected routes use `authMiddleware` from `middleware/auth.js`
3. `controllers/` — contains business logic
4. `models/` — Mongoose schemas

### Authentication

`middleware/auth.js` reads a `token` header (not `Authorization: Bearer`), verifies the JWT, and injects `userId` into `req.body`. All cart and some order routes require this middleware.

### Cart Storage

Cart data is stored directly on the `userModel` as a `cartData: Object` field (item ID → quantity map). It is **not** a separate collection. The schema uses `{ minimize: false }` to preserve empty objects.

### File Uploads

Multer stores food images to the `uploads/` directory with filenames formatted as `{timestamp}{originalname}`. They are served statically at `/images/{filename}`. The `removeFood` controller deletes the file from disk via `fs.unlink`.

### Payment Flow (Stripe)

`placeOrder` creates a Stripe Checkout session and returns the session URL. The frontend (runs on `localhost:5173`) redirects there. After payment, the frontend calls `POST /api/order/verify` with `orderId` and `success` flag — this updates `payment: true` or deletes the order if payment failed.

### Order Status Values

Orders start with status `"Food Processing"`. The `updateStatus` endpoint accepts any string — the admin panel drives this field.

## Key Notes

- `orderModel.js` has a field named `data` (not `date`) — this is a typo but changing it would require a data migration.
- Food management endpoints (`/api/food/add`, `/api/food/remove`) have no authentication — they are implicitly admin-only but not protected.
- Order list (`GET /api/order/list`) and status update (`POST /api/order/status`) have no authentication either.
- Delivery charge is hardcoded at `2` in Stripe line items (representing a fixed fee in the currency unit used).
