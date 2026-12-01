## MODIFIED Requirements

### Requirement: Page copy matches live
For every route, the normalised `innerText` of `main` SHALL match live, except for deliberate differences. A deliberate difference is one recorded in a drift report or correction list under `openspec/changes/archive/` (e.g. `2026-12-01-sync-live-content/drift-report.md`, `2026-12-01-copy-and-accent-fixes/poprawki-dla-spoldzielni.md`), or one mandated by a current spec in `openspec/specs/` (e.g. `contact-details` phone format).

#### Scenario: Text diff
- **WHEN** the text diff is run for all routes (re-run before DNS cutover)
- **THEN** every remaining difference traces to an entry in an archived drift report or correction list, or to a requirement in `openspec/specs/` that mandates the different text
