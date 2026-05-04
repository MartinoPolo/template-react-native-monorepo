# Project Instructions

## Stack
- React (web) + React Native/Expo (mobile) + Hono (API)
- TypeScript (strict, `noUncheckedIndexedAccess`)
- Gluestack UI + NativeWind (universal UI)
- Drizzle ORM (PostgreSQL, strict mode)
- Vite Plus (OxLint + Oxfmt + tsgolint) for web + API
- ESLint gap rules (type-aware, naming conventions)
- Vitest + Playwright
- pnpm workspaces monorepo

## Commands
- `pnpm run dev:web` — web dev server
- `pnpm run dev:api` — API dev server
- `pnpm run dev:mobile` — Expo dev server
- `pnpm run check:all` — full check suite (web + api + mobile)
- `pnpm run test` — all tests
- `pnpm run test:e2e` — E2E tests (web)

## Tooling
- OxLint uses `--threads=1` on Windows (in `vp lint` scripts)
- ESLint config at root (`eslint.config.mjs`) — gap rules only
- Stylelint for CSS (`stylelint.config.mjs`)
- Knip for dead code detection (web only)

## Database
- Drizzle with `strict: true` in apps/api/drizzle.config.ts
- Schema in `apps/api/src/db/schema.ts`

## Monorepo Structure
- `apps/web` — React web app (Vite Plus)
- `apps/mobile` — Expo + React Native + Expo Router + NativeWind
- `apps/api` — Hono API server (port 3001)
- `packages/shared` — Types, Zod schemas
- `packages/ui` — Gluestack UI + NativeWind components
- `tsconfig.base.json` — Shared TypeScript config (root level, extended by all packages)

## TDD
Write tests first (red), implement to pass (green), refactor. 80% coverage thresholds enforced on web.
