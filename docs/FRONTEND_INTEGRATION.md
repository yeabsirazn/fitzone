# Frontend Integration

Frontend API calls use `src/services/api.js`. The base URL is `VITE_API_URL` and credentials are included so the HttpOnly authentication cookie is sent.

The service modules replace the previous `localStorage` application persistence:

- `authService`: login, logout, current user
- `memberService`: member management
- `trainerService`: trainer management
- `programService`: program management
- `messageService`: contact submissions and admin messages
- `settingsService`: public and admin settings
- `dashboardService`: dashboard statistics
- `membershipPlanService`: public pricing plans

Authentication tokens are never stored in localStorage.
