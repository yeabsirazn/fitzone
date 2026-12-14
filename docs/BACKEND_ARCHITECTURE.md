# FitZone Backend Architecture

The frontend remains a React/Vite application. The backend is a separate Express application in `backend/`.

## Structure

- `src/app.js`: Express middleware and routes
- `src/server.js`: HTTP process lifecycle
- `src/config`: environment and Prisma configuration
- `src/middleware`: authentication, authorization, validation, and errors
- `src/routes/api.js`: versioned REST endpoints
- `prisma/schema.prisma`: PostgreSQL data model
- `prisma/seed.js`: initial administrator, settings, programs, trainers, and plans

Authentication uses signed JWTs stored in HttpOnly cookies. The frontend sends credentials with every API request. Backend middleware protects every protected route.
