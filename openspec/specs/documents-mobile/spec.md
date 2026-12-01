# documents-mobile Specification

## Purpose
TBD - created by archiving change documents-mobile-compact. Update Purpose after archive.
## Requirements
### Requirement: Documents page is compact on phones
At viewport widths below 600 px, `/dokumenty` in its default view SHALL be at most 5,500 px tall with all 20 documents listed, and SHALL NOT scroll horizontally.

#### Scenario: 390 px default view
- **WHEN** `/dokumenty` is loaded fresh (no saved view) at 390×844, DPR 3
- **THEN** `document.documentElement.scrollHeight` is ≤ 5,500, all 20 documents are present, no element extends past the right edge, and there is no visible layout jump after hydration

#### Scenario: 360 px
- **WHEN** `/dokumenty` is loaded at 360×800
- **THEN** no element extends past the right edge, and every title is fully readable (wrapped, not truncated)

### Requirement: Every document stays actionable on phones
On narrow screens each document SHALL show its title, its format, a download control and a way to open the preview, with touch targets of at least 44×44 px.

#### Scenario: Controls
- **WHEN** any document row is inspected at 390 px
- **THEN** the title, the format label, the download link (pointing at the same file as on desktop) and the preview trigger are visible, and the download and preview hit areas are each at least 44×44 px

#### Scenario: List-view controls
- **WHEN** `/dokumenty` is switched to list view and any document row is inspected at 390 px
- **THEN** the title, the format label, the download link (pointing at the same file as on desktop) and the preview trigger are visible, and the download and preview hit areas are each at least 44×44 px

#### Scenario: Preview still opens
- **WHEN** a visitor taps a document's thumbnail or preview control at 390 px
- **THEN** the preview Modal opens with that document's preview image

### Requirement: Larger screens unchanged
From 600 px up, `/dokumenty` SHALL render as before this change.

#### Scenario: Desktop and tablet
- **WHEN** `/dokumenty` is loaded at 1440×900 and at 768×1024
- **THEN** the screenshot matches the pre-change screenshot

