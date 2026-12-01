## Context

- `DokumentyContent.tsx` has a grid/list toggle. The view defaults to "grid" and is restored from localStorage after mount, to avoid a hydration mismatch.
- Grid cards contain a `next/image` preview (`.documentPreview`), a preview button that opens a Modal, the title, the description (now primary colour, from D2), the format and a download link.
- Media queries exist at 991 and 767 px. The design audit measured about 13,800 px total height at 390 (about 730 px per card).
- Archived specs that must keep passing: `text-readability` (description colours in grid and list views).

## Goals / Non-Goals

**Goals:** at most 5,500 px total height at 390 in the default (grid) view, with every document's title, format, download and preview still reachable, and nothing changed from 600 px up.
**Non-Goals:**
- search behaviour and the view toggle logic
- changing which view is the default
- desktop layout
- document content

## Decisions

1. **CSS-only compact grid under 600 px.** Each card becomes a two-column row: a thumbnail about 72–88 px wide on the left (keep it tappable to open the preview Modal), and on the right the title, format and download button. Keep the description: the residents' documents have long, similar titles and the description disambiguates them. Clamp it to 2–3 lines on mobile instead of hiding it.
   *Alternative:* default phones to list view via `matchMedia`. Rejected: the view is decided after mount, so phones would render the grid and then jump to the list.
2. **Touch targets.** The download and preview controls get at least a 44×44 px hit area on mobile.
3. **Thumbnail delivery.** Update the preview `<Image>` `sizes` so mobile fetches a thumbnail-sized file rather than a full-width one. Measure the delivered pixels against the rendered box × DPR (decode `currentSrc`, not `naturalWidth`).
4. **List view check.** Measure the list view at 390. If it's over 5,500 px, apply the same treatment; otherwise leave it.

## Risks / Trade-offs

- [Small thumbnails make documents harder to recognise visually] → titles carry the meaning; the preview stays one tap away.
- [Line-clamped descriptions hide text] → the full description is still in the DOM and in the preview Modal.

## File ownership

May edit: `src/app/dokumenty/page.module.css`, and `src/app/dokumenty/DokumentyContent.tsx` (markup or `sizes` only, if CSS alone can't do it; report it).
Must not edit: `src/app/ogloszenia/**` (the `blog-layout-parity` worker owns it), `src/components/**`, `src/lib/data/**`, `next.config.ts`, `package.json`, `public/**`.
