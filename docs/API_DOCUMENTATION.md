# FitZone API Documentation

Base URL: `/api/v1`

List responses include `data` and `pagination`.

## Authentication

- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/me`

## Public

- `GET /health`
- `GET /programs`
- `GET /trainers`
- `GET /settings`
- `GET /membership-plans`
- `POST /messages`

## Protected

- Members: `GET/POST/PATCH/DELETE /members` and `GET /members/:id`
- Trainers: `POST/PATCH/DELETE /trainers`
- Programs: `POST/PATCH/DELETE /programs`
- Memberships: `GET/POST/PATCH /memberships`
- Payments: `GET/POST/PATCH /payments`
- Attendance: `GET /attendance`, `POST /attendance/check-in`, `POST /attendance/check-out`
- Messages: `GET/PATCH/DELETE /messages`
- Settings: `PATCH /settings`
- Dashboard: `GET /dashboard/stats`, `GET /dashboard/recent-members`, `GET /dashboard/recent-payments`

Protected requests require the `fitzone_access` HttpOnly cookie.
