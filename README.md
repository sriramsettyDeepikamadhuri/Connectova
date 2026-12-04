# Connectova — Frontend through Day 13

**Tagline:** Turn Unused Data Into Local Access.

This ZIP contains the React + Vite frontend for Connectova through Day 13:
- Days 1–8: homepage, registration/login UI, role dashboard, provider and seeker screens.
- Days 9–10: profile and settings/notification preferences.
- Day 11: React Router navigation.
- Day 12: responsive dark navy, cyan and violet visual theme.
- Day 13: frontend build/testing readiness.
- Uploaded Connectova logo integrated into the welcome intro and homepage.
- Animated welcome intro plays for about 3 seconds on the first visit in a browser tab/session, then reveals the homepage.

## Run on Ubuntu

```bash
cd Connectova_Upto_Day13/frontend
npm install
npm run dev
```

Open the local URL Vite prints, normally http://localhost:5173.

## Build check

```bash
npm run build
```

## Important scope notes

This is a frontend prototype. Login, registration, profile persistence, real notifications, screenshot upload processing, provider discovery, location matching and request handling are not connected to a backend yet. The 500 m radius is displayed as the intended product requirement; live location matching is a later backend/integration task. Do not upload screenshots containing private account details.
