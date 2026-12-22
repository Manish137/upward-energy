# Upward Energy — Becoming Superhuman

Full source of the Upward Energy app: a daily-practice web app (energy cultivation / "becoming superhuman" program) built as a full-stack web app — React client, server actions, and a SQLite/Drizzle data layer.

## Contents

- `app/` — the complete app source
  - `app/client/` — React client (`src/App.tsx`, `src/content.ts` holds the full program content, `src/api.ts`, styles)
  - `app/server/` — server actions and data schema (`src/actions.ts`, `src/schema.ts`)
  - `app/drizzle/` — database migrations
  - `app/package.json`, `app/space.json`, tsconfig files — project config
- `docs/` — the project record from the original build (Nov 28, 2026)
  - `plan-2026-11-28.md` — build plan
  - `ux-design-input-2026-11-28.md` — UX design input
  - `research-2026-11-28.md` — research notes

## Notes

- Built Nov–Dec 2026 with Muse. The app passed its internal review gates (plan audit, UX review, testing) at build time.
- This repo is the handover package: it is meant to be picked up and developed further (e.g. turned into a mobile app) by another builder.
- No credentials, API keys, or user data are included. Runtime data (`app.db`) and `node_modules` are intentionally excluded.
