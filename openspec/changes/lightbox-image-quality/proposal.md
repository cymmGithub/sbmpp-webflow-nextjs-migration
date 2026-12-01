## Why

This is the last piece of the blog image polish the user asked for (design item D4, approved). Clicking a photo opens the shared Lightbox, which undoes the page-level work:
- It requests the default quality 75.
- On retina screens it shows images at **half size**. Callers pass made-up dimensions (blog 1000×700, historia 800×600), and `<Image>` without `sizes` emits 1x/2x candidates. At DPR 2 the browser picks "2x", the optimizer can only return the source (e.g. the 835 px postcard), and `width: auto` renders it at about 418 CSS px.

Separately, the archived `blog-image-rendering` spec says no blog image is ever upscaled at DPR 1, which is false for source-limited images. The walne banner is 700 px in an 840 px slot (live does the same), and the featured card is 700 px in a 776 px box. The spec also measures with `naturalWidth`, which is density-corrected and misleading with `srcset`.

## What Changes

- The Lightbox shows each image at its real aspect ratio, as large as fits in 90vw × 90vh but never larger than its intrinsic size. It uses width-descriptor candidates (`sizes`) and quality 90.
- Callers pass real intrinsic dimensions: blog via the existing `IMAGE_SIZES`, historia via real sizes for its photos.
- Correct the `blog-image-rendering` spec: allow source-limited images (recorded, matching live), measure the delivered file's real pixels instead of `naturalWidth`, and extend the quality guarantee to the lightbox.

## Capabilities

### New Capabilities
<!-- none -->

### Modified Capabilities
- `blog-image-rendering`: the upscaling rule gains a source-limited exception and a reliable measurement method; the quality rule covers lightbox requests; a new lightbox-sizing requirement

## Impact

- `src/components/ui/Lightbox.tsx`, `src/components/ui/Lightbox.module.css`
- `src/app/ogloszenia/[slug]/ArticleContent.tsx` (only the `contentImages` mapping passed to the Lightbox)
- `src/app/historia/HistoriaContent.tsx` (only the `lightboxImages` mapping) and wherever historia photo data lives, if real sizes have to be stored there
- Affects `/ogloszenia/[slug]` and `/historia` (the statute scan opens in the lightbox)
