## REMOVED Requirements

### Requirement: Every live announcement exists locally
**Reason**: The Webflow page that this requirement calls "live" no longer exists, and this repository now serves sbmpp.lublin.pl. The data files are the source of truth.
**Migration**: `content-accuracy` protects the wording of notices. `blog-layout` describes the listing and the articles.

### Requirement: Every live document is downloadable locally
**Reason**: The Webflow page no longer exists.
**Migration**: `documents-page` requires that every original file keeps its address and that every document opens as a PDF file.

### Requirement: Page copy matches live
**Reason**: The Webflow page no longer exists, so a text comparison with it is not possible.
**Migration**: `content-accuracy` requires a Polish correction list for every change of the cooperative's texts.

## ADDED Requirements

### Requirement: Addresses of the old page keep working
Every page address that the Webflow page had on the day of the move SHALL answer with status 200 at the same address: `/`, `/historia`, `/kontakt`, `/przetargi`, `/dokumenty`, `/ogloszenia`, `/ogloszenia/walne-zgromadzenie`, `/ogloszenia/jubileusz`, `/schemat-organizacyjny` and `/strefa-mieszkanca`. An announcement that the cooperative withdrew SHALL answer with status 404 and SHALL NOT appear in a list or in the sitemap.

#### Scenario: Old links
- **WHEN** each of the ten addresses is requested
- **THEN** each answers with status 200 without a redirect to another path

#### Scenario: Withdrawn announcement
- **WHEN** `/ogloszenia/nowy-rok-2026` is requested
- **THEN** the status is 404, and the address appears neither on `/`, nor on `/ogloszenia`, nor in the sitemap
