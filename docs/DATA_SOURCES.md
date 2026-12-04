# Data sources registry

Only sources with status `approved` may feed production. A competitor using a source is **not** an approval. Re-validate each endpoint, scope, realm and policy before implementing any integration. Fields below follow GEMINI.md §3.

Status: `approved` | `pending` | `blocked`. Last review: 2026-12-04 (initial list, nothing verified yet).

| Source                                               | Purpose                      | Status               | License / commercial use | Cache / redistribution | Rate limits     | Owner (responsible) | Notes                                                              |
| ---------------------------------------------------- | ---------------------------- | -------------------- | ------------------------ | ---------------------- | --------------- | ------------------- | ------------------------------------------------------------------ |
| https://www.pathofexile.com/developer/docs           | Policy, registration, limits | pending              | n/a (policy)             | n/a                    | n/a             | owner               | Primary authority. New app registrations were not being processed. |
| https://www.pathofexile.com/developer/docs/reference | API contracts                | blocked              | needs OAuth approval     | unknown                | per GGG headers | owner               | PoE2 resources limited; stash APIs documented as PoE1.             |
| https://www.pathofexile.com/trade2                   | Official trade               | approved (link only) | external link            | none — link only       | n/a             | owner               | No calls to undocumented internal endpoints.                       |
| https://poe.ninja/poe2                               | Economy / meta reference     | pending              | unknown                  | not authorized         | unknown         | owner               | Do not consume or replicate without authorization and contract.    |
| https://poe.show/docs/api                            | Candidate economy provider   | pending              | to review                | to review              | to review       | owner               | Review terms, limits, coverage, redistribution.                    |
| https://poe2db.tw/                                   | Catalog reference            | pending (link only)  | unknown                  | not authorized         | n/a             | owner               | External link; do not copy the database.                           |
| https://poe2wiki.net/                                | Mechanics reference          | pending              | per-content licenses     | attribution if used    | n/a             | owner               | Check license per page.                                            |
| https://pathofbuilding.community/                    | Planner reference            | pending              | to review                | to review              | n/a             | owner               | Verify license and formats before integrating.                     |
| https://craftofexile.com/                            | Crafting reference           | pending (link only)  | unknown                  | not authorized         | n/a             | owner               | External link or authorized integration only.                      |
| https://ggatlas.app/poe2                             | Market research              | reference only       | n/a                      | none                   | n/a             | owner               | Reference only.                                                    |
| https://poe2.nonglabs.cloud/                         | Competitor workspace         | reference only       | n/a                      | none                   | n/a             | owner               | Reference only.                                                    |

## How to add or approve a source

1. Read its terms/API docs; record URL, version, review date, license, commercial/cache/redistribution permission, limits, available fields.
2. Open a PR changing the row, with evidence (link or quoted clause).
3. The owner flips status to `approved`. Only then implement an adapter (`src/providers/`).
4. Link-only sources (HUB-01) need no data approval but must be verified to load before being published.
