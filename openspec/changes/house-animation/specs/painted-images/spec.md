## MODIFIED Requirements

### Requirement: A house starts as a drawing and takes on color
On `/`, `/historia`, `/kontakt` and `/strefa-mieszkanca` the picture of a house SHALL start as a line drawing made from the same photo with the same framing. After the picture enters the screen, a sepia wash and then the colors SHALL spread over it until the photo is complete. The drawing SHALL stay inside the same paint edge as the photo from the first frame to the last. The page SHALL NOT move while this happens.

#### Scenario: House enters the screen
- **WHEN** a visitor scrolls `/historia` until a house stands in the middle of the screen
- **THEN** the photo is complete within 2.5 seconds, and no canvas element stays in the page after that

#### Scenario: No layout shift
- **WHEN** `/historia` is scrolled from top to bottom at 390×844
- **THEN** the pictures cause no layout shift, because each frame has its final size in the static HTML

#### Scenario: One edge for the drawing and the photo
- **WHEN** a house is a drawing on `/`, `/historia`, `/kontakt` or `/strefa-mieszkanca`, at 390 or 1440 px, in Chrome, Firefox or WebKit
- **THEN** the lines of the drawing are visible, and at most 0.05 percent of the frame has lines outside of the photo
