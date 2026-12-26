# Contributing to Lumina

Thanks for helping improve Lumina!

## Local Setup

1. Fork the repository and clone your fork:
   ```bash
   git clone https://github.com/Icey067/Lumina.git
   cd Lumina
   npm install
   ```
2. Copy `.env.example` to `.env.local` and add your development API keys (or leave `VITE_FIREBASE_API_KEY` unset / as `your_firebase_key` to run in mock mode).
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Before opening a PR, verify the production build succeeds:
   ```bash
   npm run build
   ```
   You can also preview the built bundle with:
   ```bash
   npm run preview
   ```

## Branch Naming

Use short, descriptive branch names prefixed by type:

- `feat/<short-description>` for new features
- `fix/<short-description>` for bug fixes
- `docs/<short-description>` for documentation updates
- `chore/<short-description>` for maintenance tasks

## Commit Style

Keep commit messages concise and imperative (e.g. `Add Firestore security rules for items`, `Fix map marker cleanup on unmount`). Conventional commit prefixes (`feat:`, `fix:`, `docs:`, `chore:`) are welcome.

## Pull Request Steps

1. Create a branch from `main`.
2. Keep changes focused and avoid committing `.env` or secret files.
3. Run `npm run build` and test your changes locally with `npm run dev`.
4. Open a Pull Request against `main` with a clear summary of what changed and how you tested it.

## Reporting Bugs

Open a GitHub issue including:
- A clear title and summary of the problem
- Steps to reproduce
- Expected vs. actual behavior
- Browser/environment details and any console errors (without sharing API keys)
