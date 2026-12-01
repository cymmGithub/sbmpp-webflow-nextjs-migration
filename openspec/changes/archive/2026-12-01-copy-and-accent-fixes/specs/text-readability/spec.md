## ADDED Requirements

### Requirement: Accent text passes WCAG AA
The `/kontakt` LPEC emergency heading and the `/historia` "Źródło" source links SHALL have at least 4.5:1 contrast against their actual backgrounds, keeping their original hue.

#### Scenario: LPEC heading
- **WHEN** `/kontakt` is loaded
- **THEN** the LPEC heading's contrast against the tan box is ≥ 4.5:1, and its hue is within 10° of #a77c27

#### Scenario: Historia source links
- **WHEN** `/historia` is loaded
- **THEN** every "Źródło" link's contrast against its background is ≥ 4.5:1, and its hue is within 10° of #1378d1
