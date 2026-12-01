## ADDED Requirements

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
