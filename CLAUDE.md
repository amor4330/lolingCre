# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

`lolingCre` is a monorepo for a crested-gecko shop website. The React frontend (`front/`) is built to static assets and served directly by the Spring Boot backend (`back/`) — there is no separate web server in production.

## Architecture

- **Single-origin deployment.** `back/.../config/WebConfig.java` maps the resource handler `/**` to `file:../front/dist/` and forwards `/` to `index.html`. So the backend serves the frontend's build output as static files; the React app must be built (`front/dist/` populated) before the backend can serve the UI. The relative path means `bootRun` must be launched from `back/`.
- **Backend is currently UI-serving only.** MyBatis 3.0.3 + PostgreSQL (DB `lolingcre`) are configured in `application.properties`, but no controllers, services, or MyBatis mappers exist yet. `mybatis.mapper-locations` points at `classpath:mapper/**/*.xml` (i.e. `back/src/main/resources/mapper/`) — create that directory when adding the data layer. `map-underscore-to-camel-case` is on.
- **Frontend is a router-less SPA.** `App.tsx` holds `currentPage` state typed by the `Page` union in `src/types.ts` and switches between page components in `src/pages/`. Navigation is done by passing `setPage` down (e.g. to `Header`, `Footer`, `CustomerPage`) — there is no react-router. Adding a page means extending the `Page` union and the `switch` in `App.tsx`.
- **Content lives in `src/data/`** as typed TS modules (`geckos.ts`, `events.ts`) rather than coming from the backend.
- **Styling** is Tailwind CSS 4 via the `@tailwindcss/vite` plugin (no `tailwind.config.js`); custom semantic color tokens like `bg-surface` / `text-on-secondary-container` are used. Page transitions use `motion/react`.

## Commands

Frontend (`cd front`):
- `npm install` — install deps
- `npm run dev` — Vite dev server on http://localhost:3000 (hot reload, for frontend-only work)
- `npm run build` — build to `front/dist/` (required before backend serves the UI)
- `npm run lint` — type-check only (`tsc --noEmit`); there is no ESLint
- `npm run clean` — remove `dist/`

Backend (`cd back`):
- `./gradlew bootRun` — run on http://localhost:8080 (serves `../front/dist/`)
- `./gradlew test` — run all tests (JUnit 5)
- `./gradlew test --tests 'com.lolingcre.backend.BackendApplicationTests'` — run a single test class
- `./gradlew build` — full build incl. tests

## Full run (production-like)

1. `cd front && npm install && npm run build`
2. `cd back && ./gradlew bootRun` → open http://localhost:8080

## Notes

- Requires JDK 21, Node.js, and a local PostgreSQL with DB `lolingcre` (credentials `postgres`/`postgres` in `application.properties`).
- `@google/genai` is a frontend dependency and `GEMINI_API_KEY` is wired through `vite.config.ts` (`define: process.env.GEMINI_API_KEY`), but the API is not yet used anywhere in `src`. `GEMINI_API_KEY` is auto-injected by AI Studio at runtime; `DISABLE_HMR=true` is the AI Studio flag that turns off Vite HMR (see the comment in `vite.config.ts` — don't re-enable it during agent edits).
- The Vite `@` alias resolves to the `front/` root.
