Owner: worker `ui` (branch `change/timeline-dots`). See design.md for file ownership.

## 1. Check

- [x] 1.1 Change the check "timeline on computers" in `site-test.js`: the year stands on the same side as its photo, and the centers of the dot and the year are at most 4 px from the middle height of the photo, at 1000, 1440 and 1838 px in Chrome, Firefox and WebKit, and once without JavaScript. The dot stands on the axis. The check of overlaps stays, and it also covers the years against the photos. Make sure that the check finds the fault in the current version. Result: The old version gives 12 faults: all 18 dots and years are wrong at each width, with a distance of up to 228 px between the dot and the middle of the photo

## 2. Timeline

- [x] 2.1 From 1000 px, move the dot and the year to the middle height of the photo (design decisions 1 to 4). Result: The dot and the year are one element next to the photo, hidden from screen readers. The `h2` stays before the houses with an opacity of 0
- [x] 2.2 Remove the styles that no longer have a use. Result: The `span` in the `h2` has no use now, so it is gone too

## 3. Verify

- [x] 3.1 The photos, names and texts have the same positions as before at 1000, 1440 and 1838 px, and the page looks the same at 390 and 768 px. Result: In Chrome, Firefox and WebKit, also at 320, 999 and 1024 px. One name in Chrome at 1000 px moved by 0.1 px. The pictures below 1000 px are identical
- [x] 3.2 The result at 1000 and 1838 px looks like variant B of the mock. Result: The ink of the years is at most 1 px higher or lower than in the mock, measured from the dot
- [x] 3.3 The links `#r1925`, `#r1960`, `#r1983` and `#solna-5` show the year or the name below the header at 1440×900 and 1024×768. The accessibility tree has each year once, as a heading. Result: In Chrome, Firefox and WebKit. The tree has 18 headings with a year and no second reading of a year
- [x] 3.4 All parts of `site-test.js`, `npm test`, the types and ESLint pass. Result: widths 146, time 107, home 39, houses 77, pages 85, defaults 20, readable 95, sharp 9, all with 0 faults. `npm test` 29 of 29

## 4. Release

- [x] 4.1 The coordinator reviews, merges and releases the change. Live since 2026-12-31. On the live page the dots are at most 1.4 px from the middle of their photos in Chrome, Firefox and WebKit
