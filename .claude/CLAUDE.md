# Project Instructions

## Stack
- React (web) + React Native/Expo (mobile) + Hono (API)
- TypeScript (strict)
- Gluestack UI + NativeWind (universal UI)
- Drizzle ORM (PostgreSQL, strict mode)
- Vitest + Playwright
- pnpm workspaces monorepo

## Commands
- `pnpm run dev:web` — web dev server
- `pnpm run dev:api` — API dev server
- `pnpm run check:all` — full check suite across workspace
- `pnpm run test` — all tests
- `pnpm run test:e2e` — E2E tests

## Database
- Drizzle with `strict: true` in apps/api/drizzle.config.ts
- Schema in `apps/api/src/db/schema.ts`

## Monorepo Structure
- `apps/web` — React web app (Vite Plus)
- `apps/mobile` — Expo + React Native
- `apps/api` — Hono API server
- `packages/shared` — Types, hooks, API clients, Zod schemas
- `packages/ui` — Gluestack UI + NativeWind components
- `packages/config` — Shared TypeScript config
