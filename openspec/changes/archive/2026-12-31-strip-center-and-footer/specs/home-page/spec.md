## MODIFIED Requirements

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
