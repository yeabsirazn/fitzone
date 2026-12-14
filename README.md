# FitZone

FitZone is a responsive React and Vite fitness website with public pages and a
browser-local administration dashboard.

## Technology

- React 19
- Vite 8
- React Router 7
- JavaScript
- Plain CSS

## Install

```bash
npm install
```

## Develop

```bash
npm run dev
```

## Production

```bash
npm run lint
npm run build
npm run preview
```

## Public pages

- `/` - Home
- `/programs` - Program list and category filtering
- `/trainers` - Trainer profiles
- `/pricing` - Membership plans
- `/about` - Gym information and values
- `/contact` - Validated contact form

## Admin demo

- Login: `/admin/login`
- Email: `admin@fitzone.com`
- Password: `admin123`

The login is a hardcoded demo convenience only. The login flag and all application
data are stored in browser `localStorage`; route protection in this app is not
backend authorization. Do not use this demo as production authentication or to
protect sensitive data.

The dashboard provides program, trainer, member, message, and gym settings
management. CRUD changes persist in the current browser.

## Storage and security limitations

- Data is stored under `fitzone_*` keys in `localStorage`.
- Data is not synchronized between devices or browsers.
- Clearing browser storage resets the demo data.
- Malformed JSON is handled safely and falls back to defaults.
- There is no server-side database, encryption, password hashing, user
  authorization, email delivery, or payment processing.
- A production deployment requires a backend with secure authentication,
  authorization, server validation, database storage, audit logging, and
  encrypted secrets.

## Project structure

- `src/pages` - Public routes
- `src/admin` - Admin pages
- `src/components` - Public and admin reusable components
- `src/data` - Default website content
- `src/utils/storage.js` - localStorage access and demo data helpers
- `public/images` - Gym, program, and trainer images

## Deployment

Run `npm run build`, then publish the generated `dist` directory to a static
host. Configure the host to serve `index.html` for unknown paths when using
client-side routing.
