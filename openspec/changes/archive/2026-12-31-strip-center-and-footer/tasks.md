Owner: worker `ui` (branch `change/strip-center-and-footer`). See design.md for file ownership.

## 1. Strip

- [x] 1.1 Add a check to the part `houses` of `site-test.js`: after a step with the right key, the left key, and a tap on a neighbor, the current house is at most 4 px from the center from 0.9 s to 2.5 s, at 390 and 1440 px in Chrome, Firefox and WebKit. Also record the largest movement after the strip first stops. Make sure that the check finds the fault in the current version. Result: 18 faults in the old version. After the strip stopped, it scrolled 160 px more in Firefox and WebKit (51 px on a phone). The check also compares the box that the browser centers with the full box of each house, because the time of the second movement changes from run to run
- [x] 1.2 Move the scale from `.slide` to its content (design decision 1)

## 2. Footer

- [x] 2.1 Remove the link "Autor strony" and the space before it from `Footer.tsx`
- [x] 2.2 Remove the line about "Autor strony" from `poprawki-dla-spoldzielni.md`. If the list names the old link in the sentence about the jubilee, say there that the link is gone

## 3. Verify

- [x] 3.1 All parts of `site-test.js`, `npm test`, the types and ESLint pass. Result: 0 faults in the parts widths, time, home, pages, defaults, readable and sharp. The last full run of `houses` had 76 good checks and 1 fault: 83 ms for the frame time, limit 67 ms, while other programs used the processor. In two calm runs of the time checks alone, the frame time was 50 and 67 ms, and nothing failed. The old version reacts to a busy processor in the same way
- [x] 3.2 Compare pictures of the strip at rest before and after, at 390 and 1440 px in the three engines: sizes and distances of the houses stay the same. Result: 42 states, no difference in the positions and in the pictures
- [x] 3.3 Swipe, mouse drag, slider, Home and End, a tap on the current house, and the focus frame work as before. Result: yes, in the three engines, with the swipe only in Chrome. A tap on the dark area above or below a small house now moves the strip to it, as the design says
- [x] 3.4 Look at the footer at 390 and 1440 px

## 4. Release

- [x] 4.1 The coordinator reviews, merges and releases the change. Live since 2026-12-31. The part `houses` had 77 good checks and 0 faults before the release
