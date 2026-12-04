# AGENTS.md — instructions for AI agents (and humans in a hurry)

Read in this order: 1) this file, 2) `GEMINI.md` (master product/architecture spec, Portuguese), 3) `docs/ROADMAP.md`, 4) `docs/tasks/current.md`, 5) `docs/adr/`.

## Rules that always apply

- Work on **only the next unfinished phase**, in small testable steps. Don't build all tools at once; don't rewrite stable modules.
- Before coding: write scope, dependencies and acceptance criteria in `docs/tasks/current.md`. After: update `docs/ROADMAP.md`, `docs/CHANGELOG.md`, add an ADR for any significant decision, add tests.
- Never claim a test passed that you didn't run. Never mark something done without evidence.
- Never invent endpoints, prices, mechanics, probabilities, item data or licenses. Demo data only in fixtures labelled `demo`.
- Only `approved` rows in `docs/DATA_SOURCES.md` may feed production. If an integration is blocked: implement the interface, an "unavailable" state, and a manual fallback.
- Forbidden: bots, auto-trade/whisper, memory reading, client modification, undocumented endpoints, POESESSID, bypassing rate limits. No monetization features (ads, donations, paid tiers) without owner approval.
- Stop and ask before: spending money, publishing/deploying, irreversible actions, security-sensitive changes.
- Keep the disclaimer visible: "This product isn't affiliated with or endorsed by Grinding Gear Games in any way."

## Commands

Package manager is pnpm (version pinned in `package.json`). If `pnpm` is not installed: `npx pnpm@12.26.0 <cmd>` or `corepack enable`.

```
pnpm install
pnpm lint | typecheck | test | build | test:e2e | format:check
```

## Code conventions

- TypeScript strict. Server Components by default. Zod at every external boundary.
- Modules: `src/modules/<name>/{domain,application,infrastructure,ui}`; domain is pure (no React/DB); cross-module imports only through the module's `index.ts`.
- Money = decimal strings, never floats. Store UTC. `null` means unknown, never zero.
- i18n: English default + pt-BR, every user-visible string via message keys (from Phase 1).
- The tool registry (`src/modules/hub/domain/registry.ts`) is the single source for nav/search/status; IDs are permanent; status must be truthful.

## Language

Collaboration with the owner in Brazilian Portuguese. Code, comments, commits and docs in English (so international contributors can join).
