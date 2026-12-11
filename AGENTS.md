# Repository Guidelines

## Project Structure & Module Organization

This is a React 18, TypeScript, and Vite application. Application entry points are `src/main.tsx` and `src/App.tsx`. Keep route-level screens under `src/pages/`, reusable UI under `src/components/`, API requests under `src/api/`, React Query and mutation hooks under `src/hooks/`, Redux setup under `src/store/`, shared types under `src/type/`, and small utilities under `src/helpers/`. Static images and fonts live in `src/assets/`. Vite emits production files to `dist/`; do not edit generated output.

## Build, Test, and Development Commands

- `npm install` installs the locked dependencies from `package-lock.json`.
- `npm run dev` starts the local Vite development server.
- `npm run build` runs the production TypeScript/Vite build and writes to `dist/`.
- `npm test` runs the Node.js test suite in `tests/`.
- `npm run lint` runs ESLint across the repository and fails on warnings.
- `npm run preview` serves the production build locally; run `npm run build` first.

For UI changes, run lint and build and describe manual verification in the pull request.

## Coding Style & Naming Conventions

Use TypeScript for application code and React function components with hooks. Follow the repository Prettier settings: two-space indentation, semicolons, double quotes, trailing commas, and an 80-character print width. ESLint enforces React hook rules, self-closing tags, and a maximum of three function parameters. Match existing names: PascalCase for component files and components (for example, `MainPage.tsx`), and descriptive camelCase for helpers and hooks (for example, `GetFilm.ts`, `QueryFilm.ts`). Keep styles alongside their page or component as `.scss` files.

## Testing Guidelines

Tests use the built-in Node.js test runner with files named `*.test.mjs` in `tests/`. Run `npm test` for API and helper changes. There is no coverage threshold.

## Commit & Pull Request Guidelines

Recent history uses short, direct summaries, generally describing the change (for example, “Improve movie images, placeholders and modal behavior”). Keep commit subjects concise and action-oriented. Pull requests should explain the user-visible change, note affected pages or flows, link a related issue when available, and include screenshots for visual changes. Include the results of `npm run lint` and `npm run build`.

## Configuration & Assets

Keep credentials and machine-specific values out of committed files. Review `src/api/Config.ts` before changing API configuration. Add static media to `src/assets/` and use the existing placeholder assets when movie imagery is unavailable.
