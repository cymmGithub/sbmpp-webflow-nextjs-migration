# Verification — design-fixes-batch-1

Measured 2026-12-01 against `next start` (production build) on :3111, in headless Google Chrome 155 driven by playwright-core with an isolated profile. The chrome-devtools MCP profile was locked by another session. Mobile widths were emulated with `isMobile`/`hasTouch` at DPR 1. In that mode Chrome widens the layout viewport to fit overflowing content: the baseline reported `innerWidth` 405 at 360 and at 390. The mobile check therefore asserts `innerWidth === scrollWidth === emulated width`.

## Live reference (www.sbmpp.lublin.pl, 1440)

| Element | Live colour |
|---|---|
| Article body paragraphs (`/ogloszenia/jubileusz`, `.text-block-12`) | rgb(48, 47, 45) |
| Article paragraphs and list items (`/ogloszenia/walne-zgromadzenie`) | rgb(48, 47, 45) |
| Announcement descriptions (`/ogloszenia`) | rgb(48, 47, 45) |
| Document descriptions (`/dokumenty`) | rgb(48, 47, 45) |
| Org chart box title at < 480 px | 20.8px / 24px (27.2px from 480 up) |

## Scenarios

| Spec scenario | Result |
|---|---|
| Article paragraph colour, `/ogloszenia/jubileusz` | PASS: 16 paragraphs, rgb(48, 47, 45) on white, 13.37:1 (was 5.23:1) |
| Same rule, `/ogloszenia/walne-zgromadzenie` (the only article with lists) | PASS: 32 p/li, rgb(48, 47, 45), 13.37:1 |
| Document card description, `/dokumenty` | PASS: 20 cards, rgb(48, 47, 45) on #ebe9d2, 10.9:1 (was 4.26:1) |
| Featured announcement description, `/ogloszenia` | PASS: rgb(48, 47, 45) on #ebe9d2, 10.9:1 (was 4.26:1) |
| List-view and archive-row descriptions (follow-up) | PASS: `/dokumenty` list view, 20 rows, and `/ogloszenia` archive rows, 1 row: rgb(48, 47, 45) on white, 13.37:1 (was #6f6c67, 5.23:1), the same colour as the grid cards |
| Org chart 360×800 | PASS: innerWidth 360, scrollWidth 360 (was 405). Titles 20.8px; "RADA NADZORCZA SBMPP" wraps to 2 lines, inside its box on all four edges |
| Org chart 390×844 | PASS: innerWidth 390, scrollWidth 390 (was 405). Both titles on 1 line, inside their boxes |
| Width sweep 360–1280 (15 widths) | PASS: no horizontal overflow at any width; titles inside their boxes |
| Org chart desktop unchanged, 1440×900 | PASS: `compare -metric AE` before vs after = 0 px |
| Contact page numbers, `/kontakt` | PASS: "81 532 84 43", "81 534 29 93" and "81 744 23 45" shown; no "+81" on the page |
| Links unchanged | PASS: all 8 `tel:` hrefs on `/kontakt` identical, in the same order |
| "No visible text on the site starts a phone number with +81" | PASS: a `\+ ?81` scan of the visible text on all 11 routes finds nothing. Follow-up: `/strefa-mieszkanca` had `+ 81 532 84 43` hardcoded at `src/app/strefa-mieszkanca/page.tsx:49`; it now reads `81 532 84 43` (a `<strong>`, not a link) |

## D12: footer contrast

Live (`/` and `/kontakt`, 1440): the email is rgb(48, 47, 45), the credit link rgb(99, 69, 51), and "©", "SBMPP." and "Lublin 2026" rgb(73, 73, 75) (#49494b). Locally the last three were #6f6c67 at 4.26:1. All three inherit from `.text`, so the fix is one rule: `.text { color: #49494b }`.

| Spec scenario | Result |
|---|---|
| Footer contrast, `/`, `/kontakt` and `/dokumenty` | PASS on all 3: email 10.9:1, credit link 7.05:1, "©" / "SBMPP." / "Lublin 2026" rgb(73, 73, 75) at 7.32:1 on #ebe9d2. Each element's computed colour matches live |
| 1440 layout identical apart from colour | PASS on all 3: page size and every footer element rect are identical before and after. Changed pixels: 1243 per route, all inside the 3 recoloured elements, except 2 px at value 1/255 in the column just past "Lublin 2026"'s right edge (glyph antialiasing overhang). On `/`, the hero (y 88–470) also differs between two loads of the *same* build, so it is nondeterministic; everything between the hero and the footer is identical |

After D12 the full scenario suite was re-run on the rebuilt site: all 11 checks above still pass.

Note: from 480 to 499 px, "RADA NADZORCZA SBMPP" now wraps to 2 lines at 27.2px with the existing 24px line-height (`schemat-organizacyjny-480-after.webp`). Before the change, the single line ran 7.6–17.6 px past the content edge into the box's 20 px padding: off-centre, but inside the border. This is a trade, not a fix, and no spec scenario covers the band. From 500 px up the title is on one line.

## Screenshots

`*-before.webp` / `*-after.webp`. `/dokumenty` is cropped to the top 1500 px and `/ogloszenia/jubileusz` to y 700–2100; the rest are full page. The follow-up added after-shots only (`dokumenty-list-1440-after.webp`, `strefa-mieszkanca-1440-after.webp`) and refreshed `ogloszenia-1440-after.webp`. There are no before-shots for the list view or `/strefa-mieszkanca`. Their before state was #6f6c67 text and "+ 81 532 84 43", as the table above records. `ogloszenia-1440-before.webp` shows the old grey archive row. D12: `footer-kontakt-1440-before.webp` / `-after.webp` (footer strip only).
