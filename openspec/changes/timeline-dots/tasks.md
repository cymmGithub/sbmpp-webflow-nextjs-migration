Owner: worker `ui` (branch `change/timeline-dots`). See design.md for file ownership.

## 1. Check

- [ ] 1.1 Change the check "timeline on computers" in `site-test.js`: the year stands on the same side as its photo, and the centers of the dot and the year are at most 4 px from the middle height of the photo, at 1000, 1440 and 1838 px in Chrome, Firefox and WebKit, and once without JavaScript. The dot stands on the axis. The check of overlaps stays, and it also covers the years against the photos. Make sure that the check finds the fault in the current version

## 2. Timeline

- [ ] 2.1 From 1000 px, move the dot and the year to the middle height of the photo (design decisions 1 to 4)
- [ ] 2.2 Remove the styles that no longer have a use

## 3. Verify

- [ ] 3.1 The photos, names and texts have the same positions as before at 1000, 1440 and 1838 px, and the page looks the same at 390 and 768 px
- [ ] 3.2 The result at 1000 and 1838 px looks like variant B of the mock
- [ ] 3.3 The links `#r1925`, `#r1960`, `#r1983` and `#solna-5` show the year or the name below the header at 1440×900 and 1024×768. The accessibility tree has each year once, as a heading
- [ ] 3.4 All parts of `site-test.js`, `npm test`, the types and ESLint pass

## 4. Release

- [ ] 4.1 The coordinator reviews, merges and releases the change
