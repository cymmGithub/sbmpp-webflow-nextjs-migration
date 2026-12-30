Owner: worker `ui` (herdr worktree, branch `change/ui-redesign`). Read design.md first, above all decision 2 (what not to copy from the mock) and the file ownership. The numbers in brackets are the numbers of the approved changes. Commit after each group.

## 1. Start

- [x] 1.1 Run `npm ci` and `npm run build` on the unchanged branch, and make sure that both pass
- [x] 1.2 Open every mock page at 390 and 1440 px, and read `mock/build.py`, `mock/mock.css` and `mock/mock.js` completely

## 2. Files and data

- [x] 2.1 Copy the files of design decision 12 to their new places, and make sure that no file is copied that `public/` already has
- [x] 2.2 Write `tools/map-build.py`, which makes the SVG files in `public/images/mapa/` and `src/lib/data/map.ts` from `mock/mapa.json` (design decision 7)
- [x] 2.3 Extend `announcements.ts` with the event, the facts and the second list level. The notice of the meeting keeps all its words, and the jubilee article does not change
- [x] 2.4 Extend `documents.ts` with short name, note, group, number of pages, PDF file and original. The official titles stay
- [x] 2.5 Extend `buildings.ts` with id, sentence, focus point and aspect ratio. The captions and quotes stay complete, and only "z powody braku" changes to "z powodu braku"
- [x] 2.6 Put the hours, the departments and the emergency numbers into `contact.ts`, write `src/lib/officeStatus.ts`, and test every scenario of `office-status` that names a time with `npm test`

## 3. Shared parts

- [x] 3.1 Add the missing color tokens, replace the three fonts by Playfair Display (normal and italic) and Jost as variable fonts, and set the viewport for phones with a notch
- [x] 3.2 Build `useNow`, the office state, the emergency numbers and the table of hours. The server HTML shows the official hours
- [x] 3.3 Build `paint.ts` and `PaintedImage` with the plain photo as the default (design decisions 4 and 5)
- [x] 3.4 Build the header, the menu and the skip link (20)
- [x] 3.5 Build the contact strip for computers (19)
- [x] 3.6 Build the bottom bar with the sheets "Biuro" and "Awaria" (18)
- [x] 3.7 Build the footer and show it on every page (21)
- [x] 3.8 Build the announcement rows and the stamp for past events

## 4. Home page

- [x] 4.1 Build the film with its button, the paint edge, and the cases of reduced motion and blocked playback (1)
- [x] 4.2 Build the heading with the founding text, the office box and the emergency box (2)
- [x] 4.3 Add the latest announcements (3)
- [x] 4.4 Build the strip with the statute and 21 houses: swipe, drag, tap, slider, keyboard, sepia, color, drawing, caption and link (4)

## 5. Kontakt

- [ ] 5.1 Build the frames for the office, the emergency numbers and the departments (8)
- [ ] 5.2 Change the form and the server action to four fields, put errors next to the fields, and replace the form by the result (9)
- [ ] 5.3 Build the office map with the photo of the house and the link for the route, and remove the Google map (10)

## 6. Historia

- [ ] 6.1 Build the opening with the engravings, the axis, the note, the quotes and the houses on both sides (5)
- [ ] 6.2 Build the break of the axis from 1933 to 1960 (6)
- [ ] 6.3 Build the map that grows, the card of the selected house, the buttons for the four distant houses and the credit (7)
- [ ] 6.4 Connect the photos and the statute with the lightbox, and give the lightbox the look of the mock without a change to its size rules

## 7. Dokumenty and Przetargi

- [ ] 7.1 Build the five groups, the rows, the three forms with their buttons and the folded statutes (11, 12)
- [ ] 7.2 Build the search over short names, descriptions and official titles
- [ ] 7.3 Build Przetargi for an empty list and for a list with one tender (15)

## 8. Ogłoszenia

- [ ] 8.1 Build the listing with the calendar card and the rows (13)
- [ ] 8.2 Build the article of the meeting with the facts box and the agenda (14)
- [ ] 8.3 Give the jubilee article the same style, and keep its banner, pictures, captions and lightbox

## 9. Other pages

- [ ] 9.1 Change the board page to "Rada i Zarząd" and make its diagram fit 320 px (16)
- [ ] 9.2 Build the resident zone with the login card first and the photo of Solna 5 (17)
- [ ] 9.3 Make sure that the 404 page works with the new header, bar and footer and keeps its words

## 10. Clean up

- [ ] 10.1 Remove the code and the old film that nothing uses any more (design decision 12), and list the photos that no page uses

## 11. Checks

- [ ] 11.1 `npm test`, ESLint on the changed files and `npm run build` pass, and the browser console shows no error on any page
- [ ] 11.2 Widths: 11 pages at the 12 widths of `mobile-layout`, without sideways scroll and without text outside its box
- [ ] 11.3 Time: every scenario of `office-status`, the stamp before and after the event, and the contact strip on one line at each time
- [ ] 11.4 Use: every scenario of `site-navigation`, `home-page`, `history-page` and `documents-page` with touch, mouse and keyboard
- [ ] 11.5 Safe defaults: reduced motion, JavaScript off, a simulated old browser, and blocked script files
- [ ] 11.6 Form: empty form, wrong e-mail address, accepted message and refused message, with a local server in place of Resend
- [ ] 11.7 Words: the notice of the meeting, the texts on Historia, and the 18 PDF files against their originals
- [ ] 11.8 Contrast and touch areas on every page at 390 px, and contrast at 1440 px
- [ ] 11.9 Weight of the four pages and smoothness of the painting, written to `measurements.md` in this folder
- [ ] 11.10 All pages in Firefox and WebKit at 390 and 1440 px, with a look at the maps, the drawings and the film
- [ ] 11.11 Mock and site side by side for every page at 390, 768 and 1440 px. Look at each pair and repair what differs without a reason from design decision 2

## 12. Hand back

- [ ] 12.1 Write `poprawki-dla-spoldzielni.md` in Polish: every changed word with its reason, the table with the 20 document names, and the open questions
- [ ] 12.2 `openspec validate ui-redesign --strict` passes, everything is committed on `change/ui-redesign`, and the worktree is clean
- [ ] 12.3 Report to the coordinator: what is done, what differs from the mock and why, the measurements, and what is still open. Do not merge, push or deploy
