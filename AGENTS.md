# learn-english-sentences Development Guidelines

Auto-generated from all feature plans. Last updated: 2025-10-26

## Active Technologies

- Next.js (App Router, React 18, TypeScript `strict`)
- Tailwind CSS with custom design tokens
- Playwright for end-to-end coverage
- Vitest/Jest for unit utilities

## Project Structure

```text
app/
  (route groups, pages, layouts)
components/
lib/
styles/
public/
tests/
  e2e/
  unit/
```

## Commands

- `npm run dev` — run the Next.js development server
- `npm test` — execute unit tests (Vitest/Jest)
- `npm run test:e2e` — run Playwright scenarios
- `npm run lint` — lint with ESLint and Tailwind plugin

## Code Style

- Follow Next.js/TypeScript recommended lint rules with `strictNullChecks`.
- Compose UI with Tailwind utilities; extract shared patterns into headless components.
- Keep learner data types in `lib/types.ts` and reuse across client/server modules.

## Recent Changes

- [Pending automation] Populate from latest plan outputs.

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
