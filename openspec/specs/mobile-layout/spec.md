# mobile-layout Specification

## Purpose
TBD - created by archiving change design-fixes-batch-1. Update Purpose after archive.
## Requirements
### Requirement: Org chart fits narrow phones
`/schemat-organizacyjny` SHALL NOT scroll horizontally at viewport widths from 360 px up.

#### Scenario: 360 and 390 px
- **WHEN** `/schemat-organizacyjny` is loaded at 360×800 and at 390×844
- **THEN** `document.documentElement.scrollWidth` equals `window.innerWidth`, and every box title is fully visible inside its box

#### Scenario: Desktop unchanged
- **WHEN** `/schemat-organizacyjny` is loaded at 1440×900
- **THEN** the layout matches the pre-change screenshot

