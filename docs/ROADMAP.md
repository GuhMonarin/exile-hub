# Roadmap

> Source of truth for _what_ exists: `src/modules/hub/domain/registry.ts`. Source of truth for _why/how_: [`GEMINI.md`](../GEMINI.md).
> A unit test (`tests/unit/registry.test.ts`) fails if a registry ID is missing here.
> Never mark something `done` without evidence (tests, screenshot, commit). Update this file at the end of every task.

Legend: ⬜ planned · 🟨 in progress · ✅ done · ⛔ blocked/skipped (needs ADR)
Data kinds: M manual/local · D versioned data (license verified) · P approved external provider · O official OAuth · L external link

## Phases

| Phase | Name                   | Status | Exit criteria (summary)                                                               |
| ----- | ---------------------- | ------ | ------------------------------------------------------------------------------------- |
| 0     | Foundation             | ✅     | Repo, docs, ADR, lint/typecheck/test/build in CI, `.env.example`, README, registry    |
| 1     | Portal                 | ⬜     | Layout, i18n, context, directory, favorites, search, status pages; e2e desktop/mobile |
| 2     | Utilities              | ⬜     | Six local calculators with validation, edge cases, formula explanations               |
| 3     | Campaign               | ⬜     | Checklist + journal per character, import/export; publish only after owner approval   |
| 4     | Account                | ⬜     | Auth, migration, RLS, consent, deletion, export; two-user isolation tests             |
| 5     | Data                   | ⬜     | License registry, versioned pipeline, search, inspector                               |
| 6     | Economy                | ⬜     | Authorized adapter, history, scanner, opt-in alerts (else stay manual)                |
| 7     | Portfolio & farm       | ⬜     | Portfolio, sessions, reports, CSV export                                              |
| 8     | Trade                  | ⬜     | Official links + manual filters; no automation                                        |
| 9     | Crafting               | ⬜     | Manual planner → mod catalog → simulator → optimizer                                  |
| 10    | Builds                 | ⬜     | Library, graph, import/export, gear planner                                           |
| 11    | Build engine           | ⬜     | Incremental coverage, golden tests, diagnostics                                       |
| 12    | Endgame                | ⬜     | Atlas, waystones, bosses, mechanics per patch                                         |
| 13    | Filters                | ⬜     | Parser/editor/preview/export with round-trip                                          |
| 14    | Integrations/community | ⬜     | OAuth only if approved; moderated publishing; guilds                                  |
| 15    | AI                     | ⬜     | Retrieval with sources, deterministic tools, prompt-injection protection              |
| 16    | Expansion              | ⬜     | Desktop / other games only after review                                               |

## Tools (all `planned`)

| ID        | Tool                       | Phase | Data   | Status |
| --------- | -------------------------- | ----- | ------ | ------ |
| HUB-01    | Tool directory             | 1     | L      | ⬜     |
| HUB-02    | Dashboard                  | 1     | M      | ⬜     |
| HUB-03    | Global search              | 1     | M      | ⬜     |
| HUB-04    | Feedback & status          | 1     | M      | ⬜     |
| UTIL-01   | Currency converter         | 2     | M, P   | ⬜     |
| UTIL-02   | Farm calculator            | 2     | M      | ⬜     |
| UTIL-03   | Weapon comparator          | 2     | M      | ⬜     |
| UTIL-04   | Resistance calculator      | 2     | M      | ⬜     |
| UTIL-05   | Probability calculator     | 2     | M      | ⬜     |
| UTIL-06   | Regex builder              | 2     | M      | ⬜     |
| CAMP-01   | Campaign checklist         | 3     | D or M | ⬜     |
| CAMP-02   | Leveling planner           | 3     | M      | ⬜     |
| CAMP-03   | Character journal          | 3     | M      | ⬜     |
| CORE-01   | Optional account           | 4     | infra  | ⬜     |
| DATA-01   | Encyclopedia               | 5     | D      | ⬜     |
| DATA-02   | Patch notes                | 5     | D, L   | ⬜     |
| DATA-03   | Item inspector             | 5     | M, D   | ⬜     |
| ECON-01   | Market overview            | 6     | P, O   | ⬜     |
| ECON-02   | History & watchlist        | 6     | P, O   | ⬜     |
| ECON-03   | Economy scanner            | 6     | P, O   | ⬜     |
| ECON-04   | Alerts                     | 6     | P, O   | ⬜     |
| ECON-05   | Portfolio                  | 7     | M, P   | ⬜     |
| ECON-06   | Farm journal               | 7     | M      | ⬜     |
| ECON-07   | Farm advisor               | 7     | M, P   | ⬜     |
| TRADE-01  | Trade helper               | 8     | M, L   | ⬜     |
| TRADE-02  | Price check                | 8     | M, P   | ⬜     |
| CRAFT-01  | Craft cost planner         | 9     | M      | ⬜     |
| CRAFT-02  | Mod explorer               | 9     | D      | ⬜     |
| CRAFT-03  | Craft simulator            | 9     | D      | ⬜     |
| CRAFT-04  | Craft optimizer            | 9     | D, P   | ⬜     |
| BUILD-01  | Build library              | 10    | M, D   | ⬜     |
| BUILD-02  | Passive tree               | 10    | D      | ⬜     |
| BUILD-03  | Build import/export        | 10    | D      | ⬜     |
| BUILD-04  | Gear planner               | 10    | D      | ⬜     |
| BUILD-05  | Build doctor               | 11    | D, P   | ⬜     |
| BUILD-06  | Theorycraft engine         | 11    | D      | ⬜     |
| END-01    | Atlas planner              | 12    | D      | ⬜     |
| END-02    | Waystone inspector         | 12    | M, D   | ⬜     |
| END-03    | Boss planner               | 12    | M, D   | ⬜     |
| END-04    | Mechanic planners          | 12    | D      | ⬜     |
| END-05    | Map session planner        | 12    | M      | ⬜     |
| FILTER-01 | Loot filter editor         | 13    | D      | ⬜     |
| FILTER-02 | Filter templates           | 13    | D      | ⬜     |
| FILTER-03 | Filter sync                | 14    | O      | ⬜     |
| SOCIAL-01 | Meta/ladder                | 14    | O, P   | ⬜     |
| SOCIAL-02 | Build community            | 14    | infra  | ⬜     |
| SOCIAL-03 | Guild workspace            | 14    | M      | ⬜     |
| AI-01     | Game assistant             | 15    | D, P   | ⬜     |
| AI-02     | Integrated recommendations | 15    | D, P   | ⬜     |
| DESK-01   | Desktop companion          | 16    | gate   | ⬜     |
