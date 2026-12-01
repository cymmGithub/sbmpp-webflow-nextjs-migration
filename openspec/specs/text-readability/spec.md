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

### Requirement: Listing descriptions match across views
Description text in the `/dokumenty` list view and the `/ogloszenia` archive rows SHALL use the primary text colour, the same as the grid-view and featured descriptions.

#### Scenario: List-view and archive-row descriptions
- **WHEN** `/dokumenty` is switched to list view, or `/ogloszenia` is loaded
- **THEN** every list-row and archive-row description has computed colour rgb(48, 47, 45) (#302f2d), the same as the `/dokumenty` grid-view card descriptions

### Requirement: Footer text passes WCAG AA
Every text element in the site footer SHALL have at least 4.5:1 contrast against the footer's tan (#ebe9d2) background, using live's colours.

#### Scenario: Footer contrast
- **WHEN** `/`, `/kontakt` or `/dokumenty` is loaded
- **THEN** every footer text element has contrast ≥ 4.5:1 against the footer background, and "©", "SBMPP." and "Lublin 2026" have computed colour rgb(73, 73, 75) (#49494b)

### Requirement: Accent text passes WCAG AA
The `/kontakt` LPEC emergency heading and the `/historia` "Źródło" source links SHALL have at least 4.5:1 contrast against their actual backgrounds, keeping their original hue.

#### Scenario: LPEC heading
- **WHEN** `/kontakt` is loaded
- **THEN** the LPEC heading's contrast against the tan box is ≥ 4.5:1, and its hue is within 10° of #a77c27

#### Scenario: Historia source links
- **WHEN** `/historia` is loaded
- **THEN** every "Źródło" link's contrast against its background is ≥ 4.5:1, and its hue is within 10° of #1378d1

