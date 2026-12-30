# live-content-parity Specification

## Purpose
TBD - created by archiving change sync-live-content. Update Purpose after archive.
## Requirements
### Requirement: Addresses of the old page keep working
Every page address that the Webflow page had on the day of the move SHALL answer with status 200 at the same address: `/`, `/historia`, `/kontakt`, `/przetargi`, `/dokumenty`, `/ogloszenia`, `/ogloszenia/walne-zgromadzenie`, `/ogloszenia/jubileusz`, `/schemat-organizacyjny` and `/strefa-mieszkanca`. An announcement that the cooperative withdrew SHALL answer with status 404 and SHALL NOT appear in a list or in the sitemap.

#### Scenario: Old links
- **WHEN** each of the ten addresses is requested
- **THEN** each answers with status 200 without a redirect to another path

#### Scenario: Withdrawn announcement
- **WHEN** `/ogloszenia/nowy-rok-2026` is requested
- **THEN** the status is 404, and the address appears neither on `/`, nor on `/ogloszenia`, nor in the sitemap

