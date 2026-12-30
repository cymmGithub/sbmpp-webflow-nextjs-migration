## MODIFIED Requirements

### Requirement: Footer text passes WCAG AA
Every text element in the site footer SHALL have at least 4.5:1 contrast against the footer's tan (#ebe9d2) background.

#### Scenario: Footer contrast
- **WHEN** `/`, `/kontakt` or `/dokumenty` is loaded
- **THEN** every footer text element has contrast ≥ 4.5:1 against the footer background

## REMOVED Requirements

### Requirement: Listing descriptions match across views
**Reason**: `/dokumenty` has only one view after this change, and the archive rows of `/ogloszenia` are replaced.
**Migration**: See "All text passes WCAG AA" in this capability.

### Requirement: Accent text passes WCAG AA
**Reason**: The gold LPEC heading and the blue "Źródło" links no longer exist.
**Migration**: See "All text passes WCAG AA" in this capability.

## ADDED Requirements

### Requirement: All text passes WCAG AA
On every page, text SHALL have at least 4.5:1 contrast against its background. Text of at least 24 px, or at least 18.66 px in bold, SHALL have at least 3:1. This includes gold text on black, text on beige, the stamp, and the names of streets that a visitor needs to find the office.

#### Scenario: Measurement
- **WHEN** the visible text of every page is measured at 390 and 1440 px, with the menu and both sheets open and closed
- **THEN** no text is below its limit
