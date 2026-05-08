# HireSphere

Connect customers with skilled local workers — plumbers, electricians, carpenters, painters, and more.

## Tech Stack

- **Frontend (`/client`)**: Vite + React 18 + plain CSS (no Tailwind, no Next.js)
- **Backend (`/server`)**: Node.js + Express.js + MongoDB (Mongoose)

## Project Structure

```
/client   -> Vite + React frontend (plain CSS)
/server   -> Node.js + Express REST API (MongoDB / Mongoose)
```

## Getting Started

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure the server

Create `server/.env` (copy from `server/.env.example`):

```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/hiresphere
JWT_SECRET=replace-with-a-long-random-string
CLIENT_ORIGIN=http://localhost:5173
```

### 3. Seed the database (optional, recommended)

```bash
npm run seed
```

### 4. Run dev (server + client together)

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend:  http://localhost:5000/api

The Vite dev server proxies `/api/*` to the Express server.

## API Endpoints

- `POST /api/auth/register` — register customer or worker
- `POST /api/auth/login` — login
- `POST /api/auth/logout` — logout
- `GET  /api/auth/session` — current user
- `GET  /api/workers` — list workers (filters: `service`, `city`, `q`)
- `GET  /api/workers/:id` — worker detail
- `PATCH /api/workers/:id/status` — toggle availability (worker only)
- `GET  /api/jobs` — list jobs for current user
- `POST /api/jobs` — create a job request (customer)
- `GET  /api/jobs/:id` — job detail
- `PATCH /api/jobs/:id` — update job status (worker)
- `POST /api/reviews` — leave a review for a worker
