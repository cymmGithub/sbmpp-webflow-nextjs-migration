Owner: worker `ui` (branch `change/house-animation`). See design.md for file ownership.

## 1. Animation

- [x] 1.1 Give the drawing the paint edge of the photo (design decision 1)
- [x] 1.2 Start the paint in the strip after the growth of the house (decision 2)
- [x] 1.3 Turn the previous house to sepia gradually, without a flash of color, and fade paint that is not complete (decisions 3 and 4)

## 2. Verify

- [x] 2.1 Add the part `houses` to `site-test.js`. It found 18 faults in the version of 2026-12-30 before the part included Firefox and WebKit, and 0 faults in 53 checks now
- [x] 2.2 The other parts of `site-test.js`, `npm test`, the types and ESLint pass
- [x] 2.3 Look at pictures from the middle of the painting on `/`, `/historia`, `/kontakt` and `/strefa-mieszkanca` at 390 and 1440 px in Chrome, Firefox and WebKit
- [x] 2.4 Measure the frame time and the start of the paint with the processor 4 times slower

## 3. Release

- [x] 3.1 The coordinator reviews, merges and releases the change. Live since 2026-12-31. After the release 10 pages in two screen sizes and the animation in Chrome, Firefox and WebKit showed no faults
