# blog-layout Specification

## Purpose
TBD - created by archiving change blog-layout-parity. Update Purpose after archive.
## Requirements
### Requirement: Article header matches live
The article header SHALL show the title, then the description and the date, with no author name or logo, laid out to live's computed styles.

#### Scenario: Header content
- **WHEN** `/ogloszenia/jubileusz` or `/ogloszenia/walne-zgromadzenie` is loaded
- **THEN** the header shows the title, the article's `description` and its date, and no author name or logo image is present in the header

### Requirement: Article column matches live
The article text column SHALL be 840 px wide at 1440, with the title aligned to that column as on live.

#### Scenario: Column width at 1440
- **WHEN** an article is loaded at 1440×900
- **THEN** the text column's width is within 2 px of 840, and the title's left edge is within 2 px of the column's left edge

### Requirement: Related section matches live
The related section's heading SHALL be visually hidden but exposed to assistive technology. Each related card SHALL show date, title, description and "Przejdź".

#### Scenario: Related card
- **WHEN** `/ogloszenia/jubileusz` is loaded
- **THEN** the related card for `walne-zgromadzenie` shows its date, title, description and the text "Przejdź", and the "Pozostałe ogłoszenia" heading is not visible but is present in the accessibility tree

### Requirement: Listing matches live
`/ogloszenia` SHALL NOT show the local-only labels "Czytaj dalej" and "Starsze ogłoszenia", and SHALL place author and date below the description, as on live.

#### Scenario: Listing labels and meta order
- **WHEN** `/ogloszenia` is loaded
- **THEN** neither label is present, and in each card the author/date line comes after the description

### Requirement: Featured card matches live's box without distortion
The featured card image SHALL match live's box size within 4 px at 1440, and SHALL render with `object-fit: cover`, never stretched.

#### Scenario: Featured image box
- **WHEN** `/ogloszenia` is loaded at 1440×900
- **THEN** the featured image box is within 4 px of live's (about 648×428), its computed `object-fit` is `cover`, and the delivered pixels are ≥ min(box width, source width)

