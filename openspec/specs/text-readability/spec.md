# text-readability Specification

## Purpose
TBD - created by archiving change design-fixes-batch-1. Update Purpose after archive.
## Requirements
### Requirement: Article body text meets enhanced contrast
Paragraphs and list items in `/ogloszenia/[slug]` article bodies SHALL use the primary text colour, giving at least 7:1 contrast on the article background.

#### Scenario: Article paragraph colour
- **WHEN** `/ogloszenia/jubileusz` is loaded
- **THEN** every article paragraph and list item has computed colour rgb(48, 47, 45) (#302f2d), with contrast ≥ 7:1 against its background

### Requirement: Descriptions on tan surfaces pass WCAG AA
Description text on tan (#ebe9d2) surfaces SHALL have at least 4.5:1 contrast.

#### Scenario: Document card description
- **WHEN** `/dokumenty` is loaded
- **THEN** every card description has contrast ≥ 4.5:1 against the card background

#### Scenario: Featured announcement description
- **WHEN** `/ogloszenia` is loaded
- **THEN** the featured card's description has contrast ≥ 4.5:1 against the card background

### Requirement: Footer text passes WCAG AA
Every text element in the site footer SHALL have at least 4.5:1 contrast against the footer's tan (#ebe9d2) background.

#### Scenario: Footer contrast
- **WHEN** `/`, `/kontakt` or `/dokumenty` is loaded
- **THEN** every footer text element has contrast ≥ 4.5:1 against the footer background

### Requirement: All text passes WCAG AA
On every page, text SHALL have at least 4.5:1 contrast against its background. Text of at least 24 px, or at least 18.66 px in bold, SHALL have at least 3:1. This includes gold text on black, text on beige, the stamp, and the names of streets that a visitor needs to find the office.

#### Scenario: Measurement
- **WHEN** the visible text of every page is measured at 390 and 1440 px, with the menu and both sheets open and closed
- **THEN** no text is below its limit

