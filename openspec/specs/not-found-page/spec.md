# not-found-page Specification

## Purpose
TBD - created by archiving change copy-and-accent-fixes. Update Purpose after archive.
## Requirements
### Requirement: 404 page wording matches live
The not-found page SHALL show the heading "Nie znaleziono", the text "Strona której szukasz nie istnieje" and a link to `/` labelled "Strona główna".

#### Scenario: Unknown URL
- **WHEN** a visitor opens `/nie-istnieje`
- **THEN** the response status is 404, and the page shows exactly that heading, text and home link

