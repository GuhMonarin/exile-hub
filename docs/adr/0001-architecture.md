# ADR 0001 — Architecture and stack

- Status: accepted
- Date: 2026-12-04
- Deciders: project owner + AI engineer

## Context

Exile Hub is a community-driven, free portal of tools for Path of Exile 2. It must work when external integrations are unavailable (the official API is closed to new registrations; no data source is approved yet — see `docs/DATA_SOURCES.md`). One maintainer plus AI assistants initially; open to community contributions later.

## Decision

A **modular monolith**: one Next.js app, no microservices, Redis, queues or paid LLM in the MVP.

| Concern     | Choice                                              | Notes                                                                          |
| ----------- | --------------------------------------------------- | ------------------------------------------------------------------------------ |
| Framework   | Next.js 16 (App Router), React 19                   | Server Components by default; Client Components only when needed               |
| Language    | TypeScript 5, `strict` + `noUncheckedIndexedAccess` | TS 7 exists on npm but is deliberately not adopted yet (tooling compatibility) |
| Styling     | Tailwind CSS 4                                      | Original palette (charcoal/copper); no official GGG assets                     |
| Components  | shadcn/ui + Lucide                                  | **Deferred to Phase 1**: initialized when first real UI components are needed  |
| Validation  | Zod                                                 | All external input and import files                                            |
| Tests       | Vitest (unit), Playwright (e2e)                     | e2e covers desktop and 360px mobile                                            |
| Lint/format | ESLint 9 (flat) + eslint-config-next, Prettier      |                                                                                |
| Package mgr | pnpm (pinned via `packageManager`)                  | Node >= 20.9                                                                   |
| CI          | GitHub Actions                                      | lint, typecheck, unit, build, e2e                                              |
| Persistence | Phases 1–3: versioned localStorage                  | Supabase (Postgres + Auth) only in Phase 4                                     |

### Module layout

`src/modules/<module>/{domain,application,infrastructure,ui}`. Rules:

1. `domain` never imports React, Next or DB code.
2. Modules depend on each other only through their public `index.ts`.
3. One tool registry (`src/modules/hub/domain/registry.ts`) drives navigation, search and status.
4. Shared contracts live in `src/domain/types.ts`.

### Product constraints that shape the code

- Never invent endpoints, prices, mechanics or probabilities. Demo data only in fixtures labelled `demo`.
- Only data sources with status `approved` may feed production.
- No bots/automation, no POESESSID, no undocumented endpoints. See `GEMINI.md` §3.
- Free, non-commercial for now (policy review needed before any monetization).

## Consequences

- Fast to build and deploy; simple for new contributors.
- Heavy computations (craft simulator, build engine) may later need Web Workers; revisit by ADR.
- shadcn deferral means Phase 0 UI is intentionally bare.

## Open decisions (see GEMINI.md §11)

Final domain/brand check, hosting provider, data licenses, OAuth registration, build formats, revenue model.
