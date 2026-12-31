Owner: worker `ui` (branch `change/strip-center-and-footer`). See design.md for file ownership.

## 1. Strip

- [ ] 1.1 Add a check to the part `houses` of `site-test.js`: after a step with the right key, the left key, and a tap on a neighbor, the current house is at most 4 px from the center from 0.9 s to 2.5 s, at 390 and 1440 px in Chrome, Firefox and WebKit. Also record the largest movement after the strip first stops. Make sure that the check finds the fault in the current version
- [ ] 1.2 Move the scale from `.slide` to its content (design decision 1)

## 2. Footer

- [ ] 2.1 Remove the link "Autor strony" and the space before it from `Footer.tsx`
- [ ] 2.2 Remove the line about "Autor strony" from `poprawki-dla-spoldzielni.md`. If the list names the old link in the sentence about the jubilee, say there that the link is gone

## 3. Verify

- [ ] 3.1 All parts of `site-test.js`, `npm test`, the types and ESLint pass
- [ ] 3.2 Compare pictures of the strip at rest before and after, at 390 and 1440 px in the three engines: sizes and distances of the houses stay the same
- [ ] 3.3 Swipe, mouse drag, slider, Home and End, a tap on the current house, and the focus frame work as before
- [ ] 3.4 Look at the footer at 390 and 1440 px

## 4. Release

- [ ] 4.1 The coordinator reviews, merges and releases the change
