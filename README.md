# Lumina · Campus lost and found

**1st place · GDG TechSprint 2026 · Team EDTA**

[Open CampusFind](https://campusfind-7a340.web.app/) · [Case study](https://icey-portfolio.vercel.app/projects/lumina) · [Local setup](#local-setup)

Lumina helps students connect a lost-item description with a photo someone else posted. The hosted app still uses its original name, **CampusFind**.

## Try the workflow

1. Browse the feed and filter by **Lost**, **Found** or category.
2. Compare a description such as “black earbuds near the library” with photos and pinned locations.
3. For a new report, sign in with Google. A finder can attach a photo, review the suggested details and pin the location on a map.

A candidate match is a lead. Verify ownership before handing anything over. Keep identifying details private so the owner can confirm them.

## How matching works

```mermaid
flowchart TD
  A[Item photo] --> B[Gemini suggests item details]
  B --> C[Review report]
  D[TomTom map pin] --> C
  C --> E[Firestore]
  F[Lost report] --> E
  E --> G[React feed]
  G --> H[Compare candidate matches]
```

AI-generated descriptions can miss distinguishing details. Check the category, location and photo manually, especially when the app uses fallback data.

## Technology stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS |
| **Backend & Auth** | Firebase (Auth, Firestore, Hosting) |
| **AI Integration** | Gemini API |
| **Geospatial** | TomTom Maps Web SDK |
| **UI Components** | Lucide React Icons |

---

## Local setup

### Prerequisites
- Node.js (v18+)
- Google AI Studio API Key ([Gemini](https://aistudio.google.com/))
- Firebase Project setup
- TomTom Developer Key ([TomTom](https://developer.tomtom.com/))

### Installation

1.  **Clone the Repo**
    ```bash
    git clone https://github.com/Icey067/Lumina.git
    cd Lumina
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env.local` in the root:
    ```env
    VITE_FIREBASE_API_KEY=your_key
    VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
    VITE_FIREBASE_PROJECT_ID=your_project_id
    VITE_GEMINI_API_KEY=your_key
    VITE_TOMTOM_API_KEY=your_key
    ```

    Vite exposes variables prefixed with `VITE_` to the browser. Keep privileged credentials on a server and use restricted development keys for local testing.

4.  **Launch Development**
    ```bash
    npm run dev
    ```

---

## Roadmap
- [ ] **Push Notifications**: Real-time alerts when a smart match is found.
- [ ] **Verified Pickup**: QR-code based handoff system to verify item return.
- [ ] **Predictive Hotspots**: Heatmaps of where items are most commonly lost.
- [ ] **Multi-Campus Support**: Scaling the infrastructure for multiple universities.
