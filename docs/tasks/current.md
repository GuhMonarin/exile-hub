# Current task

- **Phase:** 0 — Foundation
- **Status:** done (pending owner review) — 2026-12-04
- **Next phase:** 1 — Portal (do NOT start before owner says so)

## Scope

Repository, docs, ADR, lint/typecheck/test/build in CI, `.env.example`, README, typed tool registry, diagnostic page. No paid services, no GGG integration, no remote DB.

## Dependencies

None (empty repo at start).

## Acceptance criteria

- [x] `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` pass locally (see report in CHANGELOG / PR).
- [x] Registry has unique IDs/slugs; all tools `planned`; ROADMAP lists every ID (unit-tested).
- [x] Diagnostic page shows the GGG non-affiliation disclaimer.
- [x] `.env.example` has no secrets; README documents setup.
- [x] CI workflow committed.
- [ ] `pnpm test:e2e` — see "Verification status" below.

## Verification status

Updated by the agent after running commands; see bottom of this file.

## Handoff notes for the next agent

- Read `AGENTS.md` first, then `GEMINI.md`, then `docs/ROADMAP.md`.
- Phase 1 plan: initialize shadcn/ui, `next-intl` (or equivalent; write an ADR), `[locale]` routing (en default, pt-BR), layout/header with league/patch context, tool directory from registry, favorites in versioned localStorage, search, `/status`, `/changelog`, `/privacy`, `/terms`. Rewrite this file for Phase 1 before coding.

## Verification log (2026-12-04, Windows, Node 22.18, pnpm 12.26.0)

| Command | Result |
| --- | --- |
| `pnpm lint` | pass |
| `pnpm typecheck` | pass |
| `pnpm test` | pass � 6 tests (registry uniqueness, slugs, status, ROADMAP sync) |
| `pnpm build` | pass � routes `/`, `/_not-found` |
| `pnpm test:e2e` | pass � 2 tests (desktop + 360px mobile, Chromium only) |
| `pnpm format:check` | formatted with `pnpm format` |
| CI workflow | committed, **not yet run on GitHub** (no remote yet) |

Not validated: Firefox/WebKit, GitHub Actions run, accessibility audit, LCP measurement.

## Open items for the owner

- ~~Choose a license~~ - MIT chosen (2026-12-04), see `LICENSE`.
- ~~Create the GitHub repo~~ - https://github.com/GuhMonarin/exile-hub (public). Confirm CI is green.
- Trademark/domain check for "Exile Hub" before publishing.
