# site-navigation Specification

## Purpose
TBD - created by archiving change ui-redesign. Update Purpose after archive.
## Requirements
### Requirement: Phones have a bar with four shortcuts
Below 1000 px every page SHALL have a fixed bar at the lower edge with "Biuro", "Awaria", "Dokumenty" and "Strefa". "Biuro" and "Awaria" SHALL open a sheet with the phone numbers on the same page. "Dokumenty" and "Strefa" SHALL be links. The bar SHALL NOT cover the end of any page.

#### Scenario: Sheet "Awaria"
- **WHEN** a visitor taps "Awaria" on any page at 390×844
- **THEN** a sheet opens with all emergency numbers as links, and it closes with its button "Zamknij", with the Escape key and with a tap outside

#### Scenario: Focus
- **WHEN** a sheet closes
- **THEN** the keyboard focus returns to the button that opened it

#### Scenario: End of the page
- **WHEN** a visitor scrolls to the end of any page at 390×844
- **THEN** the last line of the footer is fully visible above the bar

### Requirement: The menu is one flat list
Below 1000 px the header SHALL have a button with the visible label "Menu". It SHALL open a list of all pages without a nested level. From 1000 px the links SHALL stand in the header, and "O nas" SHALL open the links "Historia" and "Rada i Zarząd".

#### Scenario: Phone menu
- **WHEN** a visitor taps "Menu" at 390×844
- **THEN** links to `/`, `/przetargi`, `/dokumenty`, `/ogloszenia`, `/kontakt`, `/historia`, `/schemat-organizacyjny` and `/strefa-mieszkanca` are visible, the button reads "Zamknij", and the page behind the menu does not take the focus

#### Scenario: Page change
- **WHEN** a visitor opens a page from the menu
- **THEN** the menu is closed on the new page

#### Scenario: Current page
- **WHEN** a visitor is on `/dokumenty`
- **THEN** the links to `/dokumenty` in the header, in the menu and in the bar have `aria-current="page"`

### Requirement: The header makes room for the content
On phones the header SHALL be at most 72 px high. It SHALL hide when the visitor scrolls down and SHALL come back when the visitor scrolls up or when a part of it gets the keyboard focus.

#### Scenario: Scroll
- **WHEN** a visitor scrolls 700 px down and then 100 px up at 390×844
- **THEN** the header is hidden after the first move and visible after the second

### Requirement: Computers have a contact strip
From 1000 px every page SHALL have a beige strip above the header with the office state and the office number, and with the emergency line and the number 81 744 23 45. The text about the emergency line SHALL be "Teraz odbiera pogotowie" in its official hours and "Pogotowie od 15:00" at other times. From 1440 px the strip SHALL also show the heating emergency number 993. The strip SHALL stay on one line.

#### Scenario: Widths
- **WHEN** any page is loaded at 1000, 1280, 1366, 1440 or 1920 px and at any time of day
- **THEN** the strip has one line, and no text in it is cut off

#### Scenario: Office open
- **WHEN** any page is loaded at 1440 px on Wednesday at 10:00
- **THEN** the strip shows "Czynne dziś do 15:00" with 81 532 84 43, "Pogotowie od 15:00" with 81 744 23 45, and the number 993

### Requirement: The footer has the address and every page
The footer SHALL be on every page and SHALL show the name of the cooperative, the address, the office number, `sekretariat@sbmpp.lublin.pl` and `zarzad@sbmpp.lublin.pl` as links, links to all pages and the note about the jubilee. The footer SHALL NOT have a link to the author of the site.

#### Scenario: Resident zone
- **WHEN** `/strefa-mieszkanca` is loaded
- **THEN** the footer is visible there too

#### Scenario: Note about the jubilee
- **WHEN** a visitor reads the last line of the footer
- **THEN** it says "Strona została wykonana z okazji Jubileuszu 100-lecia Spółdzielni. © SBMPP." and has no link

### Requirement: The first link skips to the content
The first element that takes the keyboard focus on every page SHALL be the link "Przejdź do treści". It SHALL become visible with the focus, and SHALL move the visitor to the main content.

#### Scenario: Keyboard
- **WHEN** a visitor presses Tab once and then Enter on any page
- **THEN** the page moves to its main content

### Requirement: The board page has a clear name and its old address
The page `/schemat-organizacyjny` SHALL have the heading and the link label "Rada i Zarząd". Its address SHALL NOT change.

#### Scenario: Old link
- **WHEN** a visitor opens `/schemat-organizacyjny` from an old link
- **THEN** the page answers with status 200 and the heading "Rada i Zarząd"

