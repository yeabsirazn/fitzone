# FitZone

FitZone is a React and Vite fitness website with a separate Express and PostgreSQL
backend. Public content and administration use versioned REST APIs.

## Technology

- React 19
- Vite 8
- React Router 7
- JavaScript
- Express 5
- PostgreSQL
- Prisma ORM
- HttpOnly cookie authentication
- Plain CSS

## Install

```bash
npm install
npm run dev
```

Create `.env` in the project root if you need a custom API URL:

```text
VITE_API_URL=http://localhost:5000/api/v1
```

## Backend

```powershell
cd backend
npm install
Copy-Item .env.example .env
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

Configure `DATABASE_URL`, `TEST_DATABASE_URL`, `JWT_SECRET`, `ADMIN_EMAIL`,
`ADMIN_PASSWORD`, and `FRONTEND_ORIGIN` in `backend/.env`.

API: `http://localhost:5000/api/v1`

## Test and production build

```powershell
npm run lint
npm run build
cd backend
npm test
```

## Public pages

- `/` - Home
- `/programs` - Program list and category filtering
- `/trainers` - Trainer profiles
- `/pricing` - Membership plans
- `/about` - Gym information and values
- `/contact` - Validated contact form

## Admin

- Login: `/admin/login`
- Login credentials are created through `backend/prisma/seed.js` from environment variables.
- React route protection is not a security boundary. Protected API routes enforce authentication and role authorization.

## Storage

Application data is stored in PostgreSQL through Prisma. The frontend API client
uses credentialed HTTP requests and does not store authentication tokens in
localStorage.

## Project structure

- `src/pages` - Public routes
- `src/admin` - Admin pages
- `src/components` - Public and admin reusable components
- `src/data` - Default website content
- `src/services` - REST API client and service modules
- `backend` - Express API and Prisma database
- `docs` - Architecture and integration documentation
- `public/images` - Gym, program, and trainer images

## Deployment

Run `npm run build`, then publish the generated `dist` directory to a static
host. Configure the host to serve `index.html` for unknown paths when using
client-side routing.
