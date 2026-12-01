## Context

- `Lightbox.tsx` renders `<Image src width height className={styles.image}>`, with no `sizes` and no `quality`. The CSS is `max-width: 90vw; max-height: 90vh; width: auto; height: auto`.
- Callers: `ArticleContent.tsx` maps content images with a hardcoded `width: 1000, height: 700`; `HistoriaContent.tsx` maps `allPhotos` with `width: 800, height: 600`. Historia lightboxes the raw statute scan (`lightboxImage`), not the framed AVIF.
- `next.config.ts` already has `qualities: [75, 90]` and AVIF/WebP formats.
- Measurement lesson from the previous change: `naturalWidth` is divided by the srcset density, so measure real pixels by fetching `currentSrc` and decoding the file (request WebP via the `Accept` header if your decoder lacks AVIF).

## Goals / Non-Goals

**Goals:**
- The lightbox shows each image at min(intrinsic size, 90vw × 90vh) at its true aspect, on any DPR, with q90.
- The spec tells the truth about source-limited images.

**Non-Goals:**
- Lightbox UX (navigation, animation, focus handling)
- Thumbnail rendering on the pages
- Upscaling any source

## Decisions

1. **Real dimensions from the caller.** The blog maps through the existing `imageSize()` / `IMAGE_SIZES` in `ArticleContent.tsx`. For historia, give `lightboxImages` the real intrinsic sizes. Store them next to the historia photo data, or in a size map like the blog's, whichever is the smaller diff. Read the sizes from the actual files; don't guess.
2. **Width descriptors, CSS-controlled size.** Pass `sizes` so Next emits `w` candidates (e.g. `sizes="90vw"`), plus `quality={90}`. Size the element as `width: min(<intrinsic>px, 90vw, 90vh × aspect)` with `height: auto`. One way: an inline style `width: min(${w}px, 90vw, calc(90vh * ${w / h}))`. The rendered CSS size then no longer depends on which candidate arrived. *Alternative:* `fill` in a sized box. Rejected because it needs the same arithmetic plus an extra wrapper.
3. **Spec correction.** "Delivered pixels ≥ rendered width" becomes "≥ min(rendered width × DPR, source intrinsic width)": the optimizer must never deliver fewer pixels than the source has when the slot needs them. Images whose source is narrower than their DPR-1 slot are listed in `measurements.md` as source-limited, with their upscale factor (capped at 1.25) and live's size for reference. The featured card is 776 px locally vs 656 px on live. Matching live there is design item D6, which isn't approved, so this change doesn't touch it.

## Risks / Trade-offs

- [Historia's lightbox layout changes] → before/after screenshots of the statute scan and one building photo at 1440 DPR 1 and 2, and at 390 DPR 3.
- [Larger lightbox downloads at q90] → the lightbox is opened on demand, and the bytes buy the resolution the user asked for.

## File ownership

May edit: `src/components/ui/Lightbox.tsx`, `src/components/ui/Lightbox.module.css`, the `contentImages` mapping in `src/app/ogloszenia/[slug]/ArticleContent.tsx`, the `lightboxImages` mapping in `src/app/historia/HistoriaContent.tsx`, and historia photo data, only to add real sizes.
Must not edit: any CSS in `src/app/**` (the `design-fixes-batch-1` worker owns the article and listing text rules), `ContactForm.*`, `next.config.ts`, `package.json`, `contact.ts`.
