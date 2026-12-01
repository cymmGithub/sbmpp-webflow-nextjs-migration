## Why

Blog images (`/ogloszenia`, `/ogloszenia/[slug]`) look soft and artifacted. The local files are byte-identical to Webflow's CDN originals, so no higher-resolution source exists online. The blur comes from the rendering itself:
- the 727×460 jubileusz banner is stretched into a 1200×450 slot (16:6, `object-fit: cover`), about 1.65× at DPR 1 and 3.3× on retina
- `next/image` re-encodes already-compressed JPEGs at its default quality of 75

The user signed off on this approach: fix layout and encoding everywhere, and AI-upscale **only** the illustrated jubileusz banner. The archival photos stay untouched.

## What Changes

- Encode blog images at a higher quality and serve modern formats (AVIF/WebP) through explicit `next/image` configuration
- Stop displaying archival content images wider than their intrinsic width
- Replace `public/images/ogloszenia/jubileusz-100.jpg` **in place** with an AI-upscaled version (≥ 2400 px wide), so the banner and the `/ogloszenia` featured card are sharp on retina screens without touching any data file
- Correct `sizes` hints where measurements show the browser picks a smaller-than-needed candidate

## Capabilities

### New Capabilities
- `blog-image-rendering`: resolution, encoding and sizing guarantees for images on the announcements pages

### Modified Capabilities
<!-- none -->

## Impact

- `next.config.ts` (`images` config)
- `src/app/ogloszenia/page.tsx`, `src/app/ogloszenia/page.module.css`, `src/app/ogloszenia/[slug]/ArticleContent.tsx` (only `<Image>` props), `src/app/ogloszenia/[slug]/page.module.css` (only image classes)
- `public/images/ogloszenia/jubileusz-100.jpg` (replaced)
- No new runtime dependencies. Upscaling tooling stays outside the repo.
