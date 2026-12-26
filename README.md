# Lumina

**1st place · GDG TechSprint 2026 · Team EDTA**

[Case study](https://icey-portfolio.vercel.app/projects/lumina) · [Hosted app (CampusFind)](https://campusfind-7a340.web.app/)

A campus lost-and-found web application where students report lost or found items with photos, AI-assisted descriptions, interactive map pins, and direct messaging.

> **Note:** The hosted app still uses its original name, **CampusFind** ([campusfind-7a340.web.app](https://campusfind-7a340.web.app/)).

## Features

- **Lost & Found Feed**: Browse reported items and filter by status (**All**, **Lost**, **Found**), category, or your own posts (`Dashboard.tsx`, `ProfileModal.tsx`).
- **3-Step Item Reporting**: Upload a photo, answer follow-up questions from **Sherlock AI** (powered by Gemini) to generate an item description, and pin the location on a TomTom map (`ReportForm.tsx`, `SherlockAgent.tsx`).
- **Map Previews & Pinning**: Interactive location selection when reporting and read-only map previews on item details (`MapContainer.tsx`).
- **Direct Messaging**: Real-time 1-on-1 chat between item owners and finders (`Messenger.tsx`).
- **Google Authentication & Profiles**: Sign in with Google via Firebase Auth, edit your display name, view your reports, or delete posts/accounts (`services/firebase.ts`, `ProfileModal.tsx`). Falls back to an in-memory mock mode when `VITE_FIREBASE_API_KEY` is not configured.

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS (CDN), Lucide React |
| **Backend & Auth** | Firebase (Authentication, Cloud Firestore, Hosting) |
| **AI** | Google Gemini (`@google/generative-ai`, `@google/genai`) |
| **Maps** | TomTom Maps Web SDK (`@tomtom-international/web-sdk-maps`) |

*(An experimental Express + SQLite backend also exists in `server/`, though the frontend currently uses `services/firebase.ts`.)*

## Local Setup

### Prerequisites

- Node.js (v18+) and npm
- A **Firebase** project with Google Sign-In enabled and Cloud Firestore configured (note: `services/firebase.ts` currently points to the `campusfind-7a340` project config; update `firebaseConfig` if using your own project)
- A **Gemini API** key from [Google AI Studio](https://aistudio.google.com/)
- A **TomTom** Maps API key from the [TomTom Developer Portal](https://developer.tomtom.com/)

### Steps

1. **Clone and install dependencies**
   ```bash
   git clone https://github.com/Icey067/Lumina.git
   cd Lumina
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Fill in `.env.local`:
   ```env
   VITE_FIREBASE_API_KEY=your_firebase_key
   VITE_GEMINI_API_KEY=your_gemini_api_key
   VITE_TOMTOM_API_KEY=your_tomtom_api_key
   ```
   > Vite exposes `VITE_`-prefixed variables to the browser. Use restricted development keys for local testing. If `VITE_FIREBASE_API_KEY` is omitted or left as `your_firebase_key`, the app runs in local mock mode.

3. **Start the dev server**
   ```bash
   npm run dev
   ```
   The app runs on port `3000` (`http://localhost:3000`).

4. **Build for production**
   ```bash
   npm run build
   npm run preview
   ```

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for setup, branch naming, and PR guidelines.

## Maintainer

- **Aaditya** ([@Icey067](https://github.com/Icey067))

## License

This project is licensed under the [MIT License](LICENSE) — Copyright (c) 2026 Team EDTA.
