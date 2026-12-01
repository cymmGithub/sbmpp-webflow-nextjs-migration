# documents-mobile-compact: verification

Measured on `next build && next start -p 3114`: the baseline from the unmodified branch, and the after state from the final code. Private headless Chrome over raw CDP, driven by `../tools/cdp.mjs` and `../tools/measure.js`. Each viewport and view gets a fresh browser context with no saved view. Images are forced eager and awaited, and fonts are awaited, before measuring.

## Baseline (task 1.1, unmodified code)

- **Grid card height (min / avg / max).** 593 / 749 / 853 px at 390, and 617 / 727 / 815 px at 360. The preview image is 308×434 at 390.
- **Grid controls at 390.** The buttons were stacked: "Podgląd" 308×37 (under 44 px) and "Pobierz" 308×43. The thumbnail was not tappable; `elementFromPoint` at its centre did not resolve to any button.
- **List controls at 390.** The thumbnail button is 56×78. "Podgląd" and "Pobierz" are 175×38 each, under 44 px. At 360 they are 160×38. The list view has no format label.
- **Delivery.** There was no `sizes`, so the srcset used x-descriptors. The grid got `w=384` at DPR 1 and `w=640` at DPR 2 or more, at every width. At DPR 3, 390 phones got `w=640` for a 308 px box.
- **Height.** The design audit's figure was "about 13,800 px". Measured here it is 16,313 at 390, because the previews render at their natural aspect ratio once loaded.

## Height and overflow

| Viewport | View | scrollHeight before | after | card min / avg / max after | scrollWidth | elements past right edge |
|---|---|---|---|---|---|---|
| 390×844 @3 | grid (default) | 16,313 | **4,939** | 175 / 203 / 243 | 390 | 0 |
| 390×844 @3 | list | 4,446 | **4,925** | 193 / 210 / 237 | 390 | 0 |
| 360×800 @3 | grid (default) | 15,887 | **5,032** | 175 / 207 / 266 | 360 | 0 |
| 360×800 @3 | list | 4,582 | **5,080** | 193 / 217 / 258 | 360 | 0 |
| 320×568 @2 | grid (default) | (not measured) | 5,452 | 175 / 225 / 312 | 320 | 0 |
| 320×568 @2 | list | (not measured) | **5,200** | 193 / 220 / 258 | 320 | 0 |
| 599×900 @3 | grid (default) | 20,198 | 4,473 | 175 / 183 / 198 | 599 | 0 |
| 599×900 @3 | list | 4,204 | 4,653 | 193 / 199 / 215 | 599 | 0 |
| 600×900 @2 | grid / list | 20,225 / 4,204 | 20,225 / 4,204 | unchanged | 600 | 0 |
| 768×1024 @1 and @2 | grid / list | 7,628 / 3,275 | 7,628 / 3,275 | unchanged | 768 | 0 |
| 1440×900 @1 and @2 | grid / list | 6,362 / 3,007 | 6,362 / 3,007 | unchanged | 1440 | 0 |

All 20 documents are present at every width. Outside the grid (navbar, header, toolbar, section padding, footer) the page takes 718 px at 390 and 742 px at 360, so the row budget was (5,500 − chrome) / 20 ≈ 239 px per row, gap included.

**List view (task 2.3, then the coordinator's follow-up).** The list was 4,446 px at 390 and 4,582 px at 360, both under 5,500, so per design decision 4 the first commit left it unchanged.

The coordinator then ruled that "Every document stays actionable on phones" covers the list view as well ("any document row"). Below 600 px, list rows now show the same format span, and their preview and download controls have a 44 px minimum height. That applies to the thumbnail button too: the landscape preview, row 20, rendered it only 56×39.55. Each row grows by about 24 px, and the list stays at or below 5,500 px at 390, 360 and 320 (4,925, 5,080 and 5,200).

## Per-document checks (grid, at 390, 360, 320 and 599)

All 20 cards pass in the grid, with no exceptions:

- **Title.** Visible and wrapped. `scrollHeight` is never more than `clientHeight`, so nothing is truncated.
- **Format label.** Visible: DOC, ODT, PDF or PNG.
- **Description.** Clamped to 2 lines. Its colour is `rgb(48, 47, 45)`, the primary colour, so the `text-readability` requirement still holds.
- **Download link.** At 390 it is 117×44, at 360 it is 102×44, and at 320 it is 82×44. Its `href` list is identical to the one at 1440.
- **"Podgląd" button.** The same sizes as the download link.
- **Thumbnail.** `elementFromPoint` at its centre resolves to the card's preview button, through the button's `::after` hit area.
- **Thumbnail delivery.** The box is 72×101.8 CSS px, which needs 216 device px at DPR 3. The delivered file decodes to 256×361, a `w=256` candidate. The baseline delivered `w=640`. Across the 20 previews the AVIF transfer drops from 1,507,829 to 203,903 bytes (7.4×).

**List view (spec: "List-view controls"), at 390, 360, 320 and 599.** All 20 rows pass, with no exceptions.

- **Title.** Visible and not truncated.
- **Format label.** Visible.
- **Description.** Its colour is `rgb(48, 47, 45)`.
- **Download `href`s.** Identical to the 1440 list.
- **Thumbnail.** Its centre resolves to the row's preview button.
- **Download link.** 175×44 at 390, 160×44 at 360 and 140×44 at 320.
- **"Podgląd" button.** The same sizes as the download link.
- **Thumbnail button.** At least 56×44, and 56×78 for A4 previews.

The smallest side of any preview or download control is 44.

## Preview Modal (spec: "Preview still opens")

At 390 @3 with touch emulation, the harness sent a real touch tap to cards 1, 2, 10, 18 and 20. Card 20 is the landscape preview. Both the thumbnail and the "Podgląd" control were tapped. All 10 taps opened `[role=dialog]` with that document's own preview image (`modal.json`). The same 10 taps in list view, on the thumbnail button and on "Podgląd", also opened the right image (`modal-list.json`).

## No hydration jump

At 390 @3, the harness loaded the page twice:
- once with `/_next/static/chunks/*` blocked, so only server-rendered HTML and CSS (`hydration.json`)
- once normally, hydrated

`scrollHeight` was 4,939 both times, and all 20 card rects (top, left, width, height) were identical. The compact layout is pure CSS, and the view still defaults to `grid` before the localStorage restore.

## Larger screens unchanged (600 px and up)

Re-run after the list follow-up, against the original baseline PNGs. The format span is hidden in both views at 600, 768 and 1440. Full-page PNGs were pixel-diffed with ImageMagick `compare -metric AE` at DPR 1:

| | before vs after | before vs after, second take | before vs before, second take (noise floor) |
|---|---|---|---|
| grid 768 | 0 | 0 | 0 |
| grid 1440 | 0 | 0 | 0 |
| list 768 | 0 | 0 | 0 |
| list 1440 | 0 | 0 | 0 |

At 600, 768 @1/@2 and 1440 @1/@2, every grid and list `img.currentSrc` is identical to the baseline:

| Width | DPR 1 | DPR 2 |
|---|---|---|
| grid | `w=384` | `w=640` |
| list | `w=64` | `w=128` |

**DPR 3 at 600 px and up** (measured on a landscape phone, 844×390 @3). The `280px` branch of `sizes` makes 280 × 3 = 840 resolve to the `w=1080` candidate. The baseline's x-descriptor srcset topped out at `w=640` for the same box, which needs 702 device px. The optimizer never upscales, so 17 of the 20 previews come back at the same byte size under the new URL. The three sources wider than 640 px change:
- `Regulamin_pracy…` gets 649 px
- `foto-pdf.png` gets 694 px
- `wzor-pelnomocnictwa…` gets 1080 px

AVIF transfer for the 20 previews goes from 1,507,829 to 1,595,433 bytes (+87.6 KB, +5.8%). The layout is unaffected: grid 7,585 px, no overflow. DPR 1 and DPR 2 at 600 px and up are exactly as before.

**Capture method.** The after screenshots at 768 and 1440 resize the viewport to the full page height and wait for images before a plain capture. The first attempt used Chrome's `captureBeyondViewport`. Mid-capture, that made Chrome re-evaluate the new `sizes` attribute's `(max-width: 599px)` condition as true, and it fetched `w=96` candidates. The 768 shot then showed unloaded images. This is a capture artifact: the same render with the tall-viewport method is AE 0 against the baseline. The baseline shots used `captureBeyondViewport`, which is stable for the old x-descriptor srcset (noise floor 0).

## Evidence files

`dokumenty-{grid,list}-{390,768,1440}-{before,after}.webp` are full-page screenshots. The 390 shots are scaled to 1 CSS px per pixel, because webp caps at 16,383 px.
