# mobile-layout Specification

## Purpose
TBD - created by archiving change design-fixes-batch-1. Update Purpose after archive.
## Requirements
### Requirement: Org chart fits narrow phones
`/schemat-organizacyjny` SHALL keep the diagram with the double frame, the dotted box of the Komisja Rewizyjna and the connecting line, and SHALL NOT scroll horizontally at viewport widths from 320 px up. On phones each row SHALL show the name on the left and the role on the right.

#### Scenario: 320, 360 and 390 px
- **WHEN** `/schemat-organizacyjny` is loaded at 320×640, 360×800 and 390×844
- **THEN** `document.documentElement.scrollWidth` equals `window.innerWidth`, and every name, role and box title is fully visible inside its box

#### Scenario: People and roles
- **WHEN** the page is compared with `src/lib/data/organization.ts`
- **THEN** it shows all 7 members of the Rada Nadzorcza, 3 members of the Komisja Rewizyjna and 3 members of the Zarząd with their roles

### Requirement: No page scrolls sideways
No page SHALL scroll horizontally at viewport widths from 320 px to 1920 px, and no text SHALL leave its frame.

#### Scenario: All pages and widths
- **WHEN** each of the 10 pages and the 404 page is loaded at 320, 360, 390, 430, 600, 768, 999, 1000, 1100, 1280, 1440 and 1920 px
- **THEN** `document.documentElement.scrollWidth` is at most `window.innerWidth`, and no text extends past the edge of the screen or of its box

### Requirement: Pages stay light on a phone
On a phone each page SHALL stay below its limit for transferred data, measured at 390×844 with DPR 3 after a scroll to the end of the page: `/` 1,600 KB, `/kontakt` 640 KB, `/dokumenty` 770 KB, `/historia` 2,700 KB. Font files SHALL stay below 200 KB on every page.

#### Scenario: Measurement
- **WHEN** the production build is measured with an empty cache
- **THEN** each of the four pages is below its limit, and the result is written in the folder of the change

### Requirement: The login button is on the first screen of a phone
`/strefa-mieszkanca` SHALL show the card with the login button before the photo on phones.

#### Scenario: Phone
- **WHEN** `/strefa-mieszkanca` is loaded at 390×844
- **THEN** the upper edge of "Przejdź do logowania" is at most 340 px from the top of the page

### Requirement: Controls fit a thumb
On phones the buttons, the phone numbers, the links in the bar and in the menu, and the buttons for the houses below the map SHALL have a touch area of at least 44×44 px. Links inside running text are an exception. A house on the map can be smaller, because a tap near it selects it.

#### Scenario: Measurement
- **WHEN** the controls of every page are measured at 390×844
- **THEN** each of them, apart from the houses on the map, has a touch area of at least 44×44 px

