# FitZone – Gym & Fitness Website

FitZone is a modern, responsive **frontend-only** website for a fitness center, built with React and Vite.
All content (programs, trainers, pricing, testimonials) comes from static mock data – there is no backend, database or login.

## Technologies Used

- [React](https://react.dev/) (with Hooks: `useState`, `useEffect`)
- [Vite](https://vitejs.dev/)
- [React Router DOM](https://reactrouter.com/)
- JavaScript (ES6+)
- Plain CSS (CSS variables + media queries)

## Features

- 6 pages: Home, Programs, Trainers, Pricing, About, Contact
- Responsive navbar with a hamburger menu on mobile (`useState`)
- Active navigation link highlighting (`NavLink`)
- Reusable components: `ProgramCard`, `TrainerCard`, `PricingCard`, `TestimonialCard`, `SectionTitle`
- Data stored in `src/data/data.js` and rendered with `.map()`
- Program category filter (All / Strength / Cardio / Flexibility / Weight Loss)
- Contact form with validation and a success message (no backend)
- Hover effects, smooth transitions and a "Most Popular" pricing plan
- Works on desktop, laptop, tablet and mobile

## How to Install

Make sure [Node.js](https://nodejs.org/) (v18 or newer) is installed, then:

```bash
cd fitzone
npm install
```

## How to Run

```bash
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

To create a production build:

```bash
npm run build
npm run preview
```

## Project Structure

```
fitzone/
├── public/
│   └── images/            # gym, program and trainer photos
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── SectionTitle.jsx
│   │   ├── ProgramCard.jsx
│   │   ├── TrainerCard.jsx
│   │   ├── PricingCard.jsx
│   │   └── TestimonialCard.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Programs.jsx
│   │   ├── Trainers.jsx
│   │   ├── Pricing.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   ├── data/
│   │   └── data.js        # all mock content
│   ├── App.jsx            # layout + routes
│   ├── main.jsx           # entry point (BrowserRouter)
│   └── index.css          # all styles
├── index.html
├── package.json
└── README.md
```

## React Concepts Demonstrated

| Concept | Where |
| --- | --- |
| Components & props | `components/*.jsx` |
| `useState` | `Navbar.jsx` (menu), `Programs.jsx` (filter), `Contact.jsx` (form) |
| `.map()` | Every list of cards |
| Conditional rendering | `ProgramCard.jsx`, `PricingCard.jsx`, `Contact.jsx` |
| Event handlers | Menu button, filter buttons, form submit |
| Routing | `App.jsx`, `Navbar.jsx` |
| Forms & validation | `Contact.jsx` |
