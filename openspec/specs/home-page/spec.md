# home-page Specification

## Purpose
TBD - created by archiving change ui-redesign. Update Purpose after archive.
## Requirements
### Requirement: The film opens the home page
The film in which the drawing of Lublin takes on color SHALL play once at the top of `/`, without sound, and a button SHALL stop it, start it and replay it. The film SHALL reach from edge to edge, and its lower edge SHALL look like a stroke of paint.

#### Scenario: Phone
- **WHEN** `/` is loaded at 390×844
- **THEN** the browser requests one phone film file of at most 800 KB, and no film file for computers

#### Scenario: Computer
- **WHEN** `/` is loaded at 1440×900
- **THEN** the film that plays is 1920 px wide

#### Scenario: Button
- **WHEN** a visitor uses the button of the film
- **THEN** its name is "Zatrzymaj film" while the film plays, "Odtwórz film" while it is stopped, and "Odtwórz film jeszcze raz" after the end

#### Scenario: Browser blocks automatic playback
- **WHEN** the browser refuses to start the film
- **THEN** the first frame is visible and the button "Odtwórz film" starts the film

#### Scenario: Reduced motion
- **WHEN** `/` is opened with `prefers-reduced-motion: reduce`
- **THEN** the last frame in color is visible, no film file is requested, and the button is not shown

### Requirement: Office and emergency numbers follow the film
On `/` the heading, the office box and the emergency box SHALL come directly after the film. The box SHALL show the office state, a button that calls 81 532 84 43, a link to `/kontakt` and the emergency numbers.

#### Scenario: Phone
- **WHEN** `/` is loaded at 390×844
- **THEN** the upper edge of the button "Zadzwoń 81 532 84 43" is at most 620 px from the top of the page

#### Scenario: Founding text
- **WHEN** `/` is loaded
- **THEN** the page still tells who founded the cooperative on 16 June 1925

### Requirement: The latest announcements are on the home page
`/` SHALL list the announcements from `src/lib/data/announcements.ts` as rows that link to their pages, with the stamp for past events, and SHALL link to `/ogloszenia`.

#### Scenario: Rows
- **WHEN** `/` is loaded on 2026-12-30
- **THEN** the row "Walne Zgromadzenie" shows the date, the time and the place of the meeting and the stamp "Termin minął", and the row "Jubileusz 100-lecia" links to `/ogloszenia/jubileusz`

### Requirement: One strip shows a hundred years of houses
`/` SHALL show a strip with 22 pictures in the order of the years: the statute of 1925 and the 21 houses from 1927 to 2000. The current house SHALL be in the middle and larger than its neighbors, and the strip SHALL NOT move again after it stops. Earlier houses SHALL be in sepia, the current one in color, and later ones as drawings. The paint SHALL start after the current house has its full size, and the previous house SHALL turn to sepia gradually. If the drawing effect is not possible, later houses SHALL be plain photos. The strip SHALL show the name, the year and, if the data has one, a sentence about the current house, and SHALL link to the same house on `/historia`.

#### Scenario: Slider
- **WHEN** a visitor moves the slider to 1970
- **THEN** "Narutowicza 38–42" is the current house, its year reads 1970, and the link leads to `/historia#narutowicza-38-42`

#### Scenario: Gap without new houses
- **WHEN** the visitor looks at the scale of the slider
- **THEN** the distance between two marks is proportional to the years between them, and the gap from 1933 to 1960 has the label "27 lat przerwy"

#### Scenario: Keyboard
- **WHEN** the slider has the focus and the visitor presses the right arrow key, Home or End
- **THEN** the strip moves to the next house, to the statute or to the last house, and a screen reader hears the name and the year

#### Scenario: Touch and mouse
- **WHEN** a visitor swipes the strip, drags it with the mouse, or taps a neighbor
- **THEN** the strip stops with one picture in the middle, and that picture takes on color

#### Scenario: Stop in the middle
- **WHEN** the visitor moves one house forward or back with a key or a tap, in Chrome, Firefox or Safari
- **THEN** 0.9 seconds later the center of the current house is at most 4 px from the center of the strip, and it stays there

#### Scenario: Next house
- **WHEN** the visitor moves to the next house
- **THEN** the house has at least 99 percent of its full size when its paint starts, its photo is complete within 2.5 seconds, and the previous house changes from color to sepia over several frames

#### Scenario: Leaving a house while its paint spreads
- **WHEN** the visitor moves to the next house before the painting is complete
- **THEN** the paint of the previous house fades away over several frames, and the house stays in sepia without a canvas element

#### Scenario: Many houses in a short time
- **WHEN** the visitor passes many houses with fast keys, fast swipes or the slider
- **THEN** only the house in the middle is painted, no other house shows its colors for a moment, and at the end the earlier houses are in sepia and the later ones are drawings

