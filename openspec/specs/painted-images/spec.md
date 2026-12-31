# painted-images Specification

## Purpose
TBD - created by archiving change ui-redesign. Update Purpose after archive.
## Requirements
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

### Requirement: The plain photo is the default
The photo SHALL be visible at once when the effect is not possible: when JavaScript is off, when the visitor asks for reduced motion, or when the browser lacks `mask-mode: luminance` or the media feature `scripting`. No empty frame and no rectangle in one color SHALL appear in place of a photo.

#### Scenario: Reduced motion
- **WHEN** a page with house pictures is opened with `prefers-reduced-motion: reduce`
- **THEN** every photo is visible at once and no drawing file is requested

#### Scenario: JavaScript off
- **WHEN** `/historia` is opened with JavaScript off
- **THEN** all 21 house photos are visible

#### Scenario: Older browser
- **WHEN** the browser does not support `mask-mode: luminance`
- **THEN** every photo is visible at once and no gold rectangle appears

#### Scenario: Script does not arrive
- **WHEN** JavaScript is on, but the script files fail to load
- **THEN** every photo on the screen is visible within 8 seconds after the page loads

### Requirement: Drawings load only near the screen
The site SHALL request a drawing only when its frame is at most 900 px away from the screen.

#### Scenario: First screen of the home page
- **WHEN** `/` is loaded at 390×844 and the visitor does not scroll
- **THEN** no drawing file is requested for a house that is more than 900 px away from the screen

### Requirement: Painting stays smooth
Painting SHALL NOT block the page. At 390×844, device pixel ratio 3 and a processor slowed down 4 times, 95 percent of the frames SHALL take at most 67 ms while one house is painted.

#### Scenario: Slow phone
- **WHEN** the first house of the strip on `/` is painted with the processor slowed down 4 times
- **THEN** the 95th percentile of the frame time is at most 67 ms

