# Connectova — Frontend (up to December 8)

This project contains the React frontend milestones planned through Dec 8:
- Home page
- Register and Login screens (UI demo only; no real authentication yet)
- Role selection dashboard
- Provider dashboard (availability + data amount + screenshot picker UI)
- Seeker dashboard (purpose + required data + duration)
- React Router navigation and responsive styling

## Requirements
- Node.js LTS and npm
- VS Code (recommended)

## Run the project
Open a terminal in this folder, then:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Important
This is the frontend milestone only. Form submissions are currently local UI demonstrations:
- Registration/login are not connected to a backend.
- Provider availability and seeker requests are not saved to a database.
- Screenshot selection does not upload a file anywhere.
- Nearby search, GPS, notifications, OCR, and real hotspot sharing are not implemented yet.

Those features are planned for later milestones using Node.js + Express + PostgreSQL + Prisma.
