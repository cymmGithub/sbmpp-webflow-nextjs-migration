# live-content-parity Specification

## Purpose
TBD - created by archiving change sync-live-content. Update Purpose after archive.
## Requirements
### Requirement: Every live announcement exists locally
Every post linked from live `/ogloszenia` SHALL exist locally at the same slug, with the same title, date, author, description, banner image and body text, in the same listing order.

#### Scenario: Walne Zgromadzenie post
- **WHEN** a visitor opens `/ogloszenia/walne-zgromadzenie` locally
- **THEN** the page shows the live post's title, date, banner and full agenda with the live list structure (ordered lists, the second continuing from 3), with the live bold and italic emphasis

#### Scenario: Listing parity
- **WHEN** local and live `/ogloszenia` are compared
- **THEN** both list the same set of slugs in the same order (as of the sync: `walne-zgromadzenie`, `jubileusz`)

#### Scenario: Unpublished post
- **WHEN** a post that exists locally returns 404 on live (as of the sync: `nowy-rok-2026`)
- **THEN** it is removed locally: the route returns 404, and it appears in neither the listing, the related posts nor the sitemap

### Requirement: Every live document is downloadable locally
Every file offered on live `/dokumenty` SHALL be listed locally with matching title and description, and SHALL download as a valid file of the stated format.

#### Scenario: New documents present
- **WHEN** a visitor opens local `/dokumenty`
- **THEN** the 2026 cost-settlement regulation, the data-protection request form and the Walne Zgromadzenie proxy form are listed, and each download is a valid DOC/ODT file (not HTML)

#### Scenario: Superseded documents
- **WHEN** live lists only a newer version of a document
- **THEN** the local site lists only that newer version

### Requirement: Page copy matches live
For every route, the normalised `innerText` of `main` SHALL match live, except for deliberate differences. A deliberate difference is one recorded in a drift report or correction list under `openspec/changes/archive/` (e.g. `2026-12-01-sync-live-content/drift-report.md`, `2026-12-01-copy-and-accent-fixes/poprawki-dla-spoldzielni.md`), or one mandated by a current spec in `openspec/specs/` (e.g. `contact-details` phone format).

#### Scenario: Text diff
- **WHEN** the text diff is run for all routes (re-run before DNS cutover)
- **THEN** every remaining difference traces to an entry in an archived drift report or correction list, or to a requirement in `openspec/specs/` that mandates the different text

