# Exile Hub

A free, community-driven, modular portal for **Path of Exile 2**: discover tools, plan characters, track the campaign, prepare endgame, calculate crafting and farming â€” in one place. It keeps working when external integrations are unavailable.

> This product isn't affiliated with or endorsed by Grinding Gear Games in any way.

**Status:** Phase 0 (foundation) complete. No tools are available yet â€” see [`docs/ROADMAP.md`](docs/ROADMAP.md). The name "Exile Hub" is provisional until trademark/domain checks are done.

## Quick start

Requirements: Node >= 20.9, pnpm (pinned in `package.json`; if missing run `corepack enable` or use `npx pnpm@12.26.0 <cmd>`).

```bash
pnpm install
pnpm dev            # http://localhost:3000
```

| Command             | Purpose                                                       |
| ------------------- | ------------------------------------------------------------- |
| `pnpm lint`         | ESLint                                                        |
| `pnpm typecheck`    | `tsc --noEmit`                                                |
| `pnpm test`         | Vitest unit tests                                             |
| `pnpm build`        | Production build                                              |
| `pnpm test:e2e`     | Playwright (run `pnpm exec playwright install chromium` once) |
| `pnpm format:check` | Prettier                                                      |

No environment variables are needed in Phase 0 (see `.env.example`).

## Documentation map

| File                                             | What                                                              |
| ------------------------------------------------ | ----------------------------------------------------------------- |
| [`GEMINI.md`](GEMINI.md)                         | Master spec: product, constraints, architecture, formulas (pt-BR) |
| [`AGENTS.md`](AGENTS.md)                         | Rules for AI agents / quick onboarding                            |
| [`CONTRIBUTING.md`](CONTRIBUTING.md)             | How to contribute                                                 |
| [`docs/ROADMAP.md`](docs/ROADMAP.md)             | Phases and every tool with status                                 |
| [`docs/tasks/current.md`](docs/tasks/current.md) | Active task, acceptance criteria, handoff notes                   |
| [`docs/adr/`](docs/adr)                          | Architecture decision records                                     |
| [`docs/DATA_SOURCES.md`](docs/DATA_SOURCES.md)   | Approved/blocked data sources and licenses                        |
| [`docs/CHANGELOG.md`](docs/CHANGELOG.md)         | What changed                                                      |

## Layout

```
src/app/            routes (Next.js App Router)
src/domain/         shared contracts (pure types)
src/modules/hub/    tool registry (single source of truth)
src/lib/            shared helpers
tests/{unit,e2e}/   Vitest and Playwright
docs/               roadmap, ADRs, tasks, data sources
```

## License

Not yet chosen (`UNLICENSED`). The owner must pick a license before the repository is made public â€” see `docs/tasks/current.md`.

