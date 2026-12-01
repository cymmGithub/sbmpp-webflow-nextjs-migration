## Context

- Drift items, from `openspec/changes/archive/2026-12-01-sync-live-content/drift-report.md`:
  - O5: listing labels, and the position of author and date
  - J1/W2: article header shows the author and logo locally; live shows description and date
  - J4/W2: the "Pozostałe ogłoszenia" heading is `display:none` on live
  - J5: live's related card shows date, title, description and "Przejdź"
- Measured: live's text column is 840 px and local's `.content` is 768. The local title block aligns to the container rather than the 840 column. Live's featured card is 648.5×428 at 1440 (`object-fit: fill`); local's is 776×416.
- Already done and must not regress:
  - native-aspect 840 px banner
  - figure/figcaption credits
  - q90 AVIF
  - real-size lightbox
  - D1/D2 text colours (archived specs: `blog-image-rendering`, `text-readability`)

## Goals / Non-Goals

**Goals:** live's structure and box sizes on `/ogloszenia` and `/ogloszenia/[slug]` at 1440, 768 and 390.
**Non-Goals:**
- copying live's distortions or defects
- meta text size and contrast (D10)
- the 404 page (D7)
- any other route
- content changes

## Decisions

1. **Live's computed styles are the source of truth** for every element this change restructures. Measure live (1440 and 390, images eager-loaded) before editing, and match font, size, colour, spacing and box sizes. Where live's meta styling differs from local's, match live for the elements touched.
2. **No distortion.** The featured image uses live's box with `object-fit: cover`, not live's `fill`. This is a deliberate parity exception; record it in the verification notes.
3. **Hidden heading stays accessible.** Use a visually-hidden pattern (clip/position) rather than `display:none`, so the related section keeps a heading for screen readers.
4. **Images keep working.** When the column grows to 840, update the content-image `sizes` hints to match (80% of the column = 672 px) and re-measure with the `blog-image-rendering` method: decoded pixels of `currentSrc`, not `naturalWidth`. Update the source-limited scenario's dated example (MODIFIED requirement, full block).
5. **No new data fields.** `description` and `date` already exist on announcements.

## Risks / Trade-offs

- [Removing the author line loses "Zarząd SBMPP" attribution on articles] → this matches live; the cooperative chose it.
- [Cropping the featured image with cover hides about 10% of the photo] → better than live's stretch; check the crop keeps the subject.

## File ownership

May edit: `src/app/ogloszenia/page.tsx`, `src/app/ogloszenia/page.module.css`, `src/app/ogloszenia/[slug]/ArticleContent.tsx` (header, related section, `sizes` hints), `src/app/ogloszenia/[slug]/page.module.css`, and `src/lib/data/announcements.ts` (only if unavoidable; report it).
Must not edit: `src/app/dokumenty/**` (the `documents-mobile-compact` worker owns it), `src/components/**`, `next.config.ts`, `package.json`, `public/**`, and the IMAGE_SIZES values.
