## MODIFIED Requirements

### Requirement: Documents page is compact on phones
At viewport widths below 600 px, `/dokumenty` SHALL be at most 4,300 px tall when it is loaded, with 17 documents visible and three older statutes folded, and SHALL NOT scroll horizontally.

#### Scenario: 390 px default view
- **WHEN** `/dokumenty` is loaded at 390×844, DPR 3
- **THEN** `document.documentElement.scrollHeight` is ≤ 4,300, all 20 documents are in the page, no element extends past the right edge, and there is no visible layout jump after hydration

#### Scenario: 360 px
- **WHEN** `/dokumenty` is loaded at 360×800
- **THEN** no element extends past the right edge, and every title is fully readable (wrapped, not truncated)

### Requirement: Every document stays actionable on phones
On narrow screens each document SHALL show its short name, its description and its format, and the whole row SHALL open the PDF file. The touch target of a row and of each button SHALL be at least 44 px high.

#### Scenario: Rows
- **WHEN** any document row is inspected at 390 px
- **THEN** the short name, the description, the format and the number of pages are visible, and a tap anywhere on the row opens the PDF file

#### Scenario: Forms
- **WHEN** one of the three forms is inspected at 390 px
- **THEN** the buttons "Podgląd" and "Pobierz DOC" or "Pobierz ODT" are visible, and each is at least 44×44 px

## REMOVED Requirements

### Requirement: Larger screens unchanged
**Reason**: The new page replaces the old layout at every width.
**Migration**: See the capability `documents-page`.
