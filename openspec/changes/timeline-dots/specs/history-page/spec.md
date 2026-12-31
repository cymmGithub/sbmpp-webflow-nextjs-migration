## MODIFIED Requirements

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
