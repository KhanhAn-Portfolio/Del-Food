# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Structure

This is a monorepo with three separate Node.js/npm projects, each with its own `node_modules` and `package.json`:

- `backend/` — Express REST API (port 4000)
- `frontend/` — React customer-facing app (Vite, default port 5173)
- `admin/` — React admin panel (Vite, default port 5174)

Each sub-project must be run from its own directory. There is no root-level package.json or shared tooling.

## Development Commands

Run each in its own terminal from the respective directory:

```bash
# Backend
cd backend && npm run server      # nodemon server.js

# Frontend
cd frontend && npm run dev        # vite dev server

# Admin
cd admin && npm run dev           # vite dev server

# Lint (frontend or admin)
cd frontend && npm run lint
cd admin && npm run lint
```

## Environment Setup

`backend/.env` is required:
```
JWT_SECRET=...
STRIPE_SECRET_KEY=...
MONGO_URI=...
```

Both `frontend` and `admin` read `VITE_API_URL` from their own `.env` files (falls back to `http://localhost:4000` in frontend's `StoreContext`).

## Architecture Overview

### Backend (`backend/`)

Express v5 + MongoDB (Mongoose) + JWT + Stripe + Multer. Uses ES modules throughout.

- `server.js` — app entry; mounts routers, serves `uploads/` as static at `/images`
- `routes/` → `controllers/` — standard route/controller split
- `middleware/auth.js` — reads JWT from `token` request header (not `Authorization: Bearer`), injects `userId` into `req.body`
- Cart data lives on `userModel.cartData` (an Object field), not a separate collection
- Food images stored in `uploads/` as `{timestamp}{originalname}`
- Stripe Checkout: `placeOrder` returns a session URL; frontend calls `/api/order/verify` after redirect

See `backend/CLAUDE.md` for detailed backend notes including known issues (typo `data` vs `date` in orderModel, unauthenticated food/order endpoints).

### Frontend (`frontend/`)

React 19 + React Router v7 + Axios. No Redux — global state via `StoreContext` (`src/context/StoreContext.jsx`).

`StoreContext` holds: `food_list`, `cartItems`, `token`, `url`, and cart mutation functions. Token is persisted to `localStorage`. On mount it fetches the food list and, if a token exists, loads cart data from the backend.

Routes: `/` (Home), `/cart`, `/order` (PlaceOrder), `/verify` (post-Stripe), `/myorders`

### Admin (`admin/`)

React 19 + React Router v7 + Axios + react-toastify. No shared context — `url` is passed as a prop from `App.jsx` to each page.

Pages: `/add` (Add food item with image upload), `/list` (food list with delete), `/orders` (view + update order status)
