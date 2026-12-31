# history-page Specification

## Purpose
TBD - created by archiving change ui-redesign. Update Purpose after archive.
## Requirements
### Requirement: The timeline shows every house with its full text
`/historia` SHALL show the statute of 1925 and the 21 houses in the order of the years, with the name of the house above its photo. Every text about a house and every quote that the page had before this change SHALL stay on the page with all its words. Only the differences that the correction list of a change names are allowed. From a width of 1000 px, the dot and the year of an entry SHALL stand at the middle height of its photo. If an entry has two houses, the photo next to the axis counts.

#### Scenario: Words are kept
- **WHEN** the words of the captions and quotes in `src/lib/data/buildings.ts` before this change are compared with the text of `/historia`
- **THEN** every word is present, apart from the differences in the correction list

#### Scenario: Year of construction
- **WHEN** a visitor reads the start of the timeline
- **THEN** a note says that the axis shows the year of construction, that the photos show the houses today, and that the drawings were made from these photos

#### Scenario: Link to one house
- **WHEN** a visitor opens `/historia#solna-5`
- **THEN** the name "Solna 5" is visible below the header, and the photo takes on color

#### Scenario: Computer
- **WHEN** `/historia` is loaded at 1440×900
- **THEN** the houses stand on alternating sides of the axis, each year stands between its dot and its photo, and no two years or texts overlap

#### Scenario: Dots level with the photos
- **WHEN** `/historia` is loaded at a width of 1000, 1440 or 1838 px, with or without JavaScript
- **THEN** the center of every dot is on the axis, and the centers of the dot and of the year are at most 4 px above or below the middle of their photo

#### Scenario: Link to a year
- **WHEN** a visitor at 1440×900 follows the link "1960" at the top of `/historia`
- **THEN** the year 1960 is on the screen, below the header

### Requirement: The war breaks the axis
Between 1933 and 1960 the axis SHALL be a dashed line, and the text about the war and the Stalinist period SHALL stand in that gap.

#### Scenario: Gap
- **WHEN** a visitor scrolls from 1933 to 1960
- **THEN** the axis is dashed between the two years, and the text that starts with "Rozwój Spółdzielni został brutalnie przerwany" is visible there

### Requirement: The map grows with the cooperative
`/historia` SHALL show a drawn map with street names in the section `#mapa`. When the map enters the screen, a counter SHALL run from 1925 to 2000 and each house SHALL light up in its year. A house on the map SHALL be selectable by touch, mouse and keyboard, and the page SHALL then show its photo, name, year and a link to its place on the timeline. Houses outside the map SHALL be buttons below it.

#### Scenario: Growth
- **WHEN** the map enters the screen
- **THEN** the counter reaches 2000 in at most 6 seconds, and all houses in the frame are lit

#### Scenario: Select a house
- **WHEN** a visitor taps within 20 px of a house on the map, or focuses a house and presses Enter
- **THEN** the card shows the photo, the name and the year of that house

#### Scenario: Reduced motion
- **WHEN** `/historia` is opened with `prefers-reduced-motion: reduce`
- **THEN** all houses are lit at once and the counter reads 2000

#### Scenario: Source of the map
- **WHEN** the map is shown on `/historia` or `/kontakt`
- **THEN** the text "© OpenStreetMap" stands next to it and links to `https://www.openstreetmap.org/copyright`

### Requirement: Photos open in the lightbox
Every house photo on the timeline and the scan of the statute SHALL open in the lightbox, with buttons for the previous and the next picture and with the name and the year of the house. The lightbox SHALL use the largest file that the repository has for the house.

#### Scenario: Open and close
- **WHEN** a visitor opens the photo of Solna 5, goes to the next picture and closes the lightbox
- **THEN** the next picture is Chopina 8, and the focus returns to a photo on the timeline

