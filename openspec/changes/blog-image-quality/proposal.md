## Why

Blog images (`/ogloszenia`, `/ogloszenia/[slug]`) look soft and artifacted. The local files are byte-identical to Webflow's CDN originals, so no higher-resolution source exists online. The blur comes from the rendering itself:
- the 727×460 jubileusz banner is stretched into a 1312×492 slot at 1440 px (16:6, `object-fit: cover`). That is 1.80× at DPR 1 and 3.61× on retina, and it crops about 40 % of the height. Live renders it at its native aspect ratio, 840 px wide.
- content images are forced into a 768×500 box, which squashes `powojenny-lublin` by about 3.4 %
- `next/image` re-encodes already-compressed JPEGs at its default quality of 75

The user signed off on this approach: fix layout and encoding everywhere, and AI-upscale **only** the illustrated jubileusz banner. The archival photos stay untouched.

## What Changes

- Encode blog images at quality 90 and serve modern formats (AVIF/WebP) through explicit `next/image` configuration
- Render the article banner at its native aspect ratio, at most 840 px wide and centred, as on live (this drops the 16:6 cover box)
- Render content images at their intrinsic aspect ratio, 80 % of the column as on live, never wider than their intrinsic width, with their credit (the image block's `alt`) as a `figcaption`
- Replace `public/images/ogloszenia/jubileusz-100.jpg` **in place** with an AI-upscaled version (1920 px wide, ≥ 2× its largest rendered width), so the banner and the `/ogloszenia` featured card are sharp on retina screens without touching any data file
- Correct `sizes` hints where measurements show the browser picks a smaller-than-needed candidate

## Capabilities

### New Capabilities
- `blog-image-rendering`: resolution, encoding and sizing guarantees for images on the announcements pages

### Modified Capabilities
<!-- none -->

## Impact

- `next.config.ts` (`images` config)
- `src/app/ogloszenia/page.tsx`, `src/app/ogloszenia/page.module.css`, `src/app/ogloszenia/[slug]/ArticleContent.tsx` (image rendering only: banner, image branch with its figure wrapper, `<Image>` props), `src/app/ogloszenia/[slug]/page.module.css` (only image classes)
- `public/images/ogloszenia/jubileusz-100.jpg` (replaced)
- No new runtime dependencies. Upscaling tooling stays outside the repo.
