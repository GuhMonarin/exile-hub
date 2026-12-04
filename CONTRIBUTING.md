# Contributing to Exile Hub

Exile Hub is a free, community-driven toolkit for Path of Exile 2. Contributions are welcome.

## Before you start

1. Read [`AGENTS.md`](AGENTS.md) (rules apply to humans too) and [`docs/ROADMAP.md`](docs/ROADMAP.md).
2. Check [`docs/tasks/current.md`](docs/tasks/current.md) for the active phase. We work phase by phase; open an issue before starting work on a tool from a later phase.
3. Never submit code or data copied from other sites without a compatible license. New data sources must go through `docs/DATA_SOURCES.md`.

## Workflow

```
pnpm install
pnpm dev          # http://localhost:3000
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

- Branch from `main`; one focused change per PR; use conventional-style commit messages (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).
- Add/adjust unit tests for any pure logic (formulas especially, with edge cases). Update docs and `docs/CHANGELOG.md`.
- Tool statuses in the registry must be truthful; don't add UI for something that doesn't work.

## Not accepted

Bots, automation of gameplay or trading, scraping undocumented endpoints, anything asking for POESESSID or credentials, use of official GGG assets/logos.
