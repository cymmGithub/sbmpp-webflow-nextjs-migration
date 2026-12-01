## Why

Design item D9, approved by the user. On phones `/dokumenty` is about 13,800 px tall: each of the 20 grid cards takes about 730 px, mostly preview image. Older residents looking for one regulation have to scroll through roughly 16 screens. This is a deliberate improvement over live, which has the same problem.

## What Changes

- Below 600 px, grid cards become compact rows: a small preview thumbnail (still tappable to open the full preview), the title, the format label and a download button with a 44 px or larger target. CSS-driven, so there's no layout flash on load.
- The list view gets checked at the same widths and tightened only if it is also long.
- From 600 px up, nothing changes.

## Capabilities

### New Capabilities
- `documents-mobile`: compact, scannable `/dokumenty` on narrow screens

### Modified Capabilities
<!-- none -->

## Impact

- `src/app/dokumenty/page.module.css` (mobile media queries)
- `src/app/dokumenty/DokumentyContent.tsx` only if the markup can't support the compact row (report it)
