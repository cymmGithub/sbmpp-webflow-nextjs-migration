# Measurements: blog-image-quality

## Method

- Local `next build` and `next start` on :3108. Before the "after" run, `.next/cache/images` was deleted so the optimizer could not serve a cached 727 px banner under the unchanged URL.
- The browser was Playwright driving system Chrome at a 1440×900 viewport, with DPR 1 and DPR 2 each run in a fresh context. Lazy images were forced eager and every image was awaited.
- Routes: `/ogloszenia`, `/ogloszenia/jubileusz`, `/ogloszenia/nowy-rok-2026`.
- **Delivered px** is the decoded pixel size of `currentSrc`, measured by loading it into a fresh `Image()`. `img.naturalWidth` is not used because it is density-corrected for `w` srcsets.
- **Bytes** is the response body as received; images carry no content-encoding. **Box** is `getBoundingClientRect()`.
- The navbar SVGs (`sbmpp-logo.svg`, `jubileusz.svg`) always pass and are left out of the tables.

Caveat on the `relatedImage` rows: Chrome reuses a larger, already-cached candidate of the same URL from an earlier route in the same context, so their `w` and bytes overstate a cold load. The pass/fail result is unaffected.

## Live reference (www.sbmpp.lublin.pl, 1440×900)

- **Article banner:** `jubileusz-100.jpg` (727 px source, the same bytes as the repo original) renders at **840×532**, native aspect, no crop. Its wrapper is `.news-content`, `max-width: 840px`, centred. That is 1.16× upscale at DPR 1 and 2.31× at DPR 2.
- **Content images:** rendered at **80 % of the column** (672 px of 840), centred, inside a lightbox link with 20 px vertical margin.
- **Credits:** both archival images carry a credit line directly below: 12.8 px / 24 px Playfair Display, `rgb(99, 69, 51)` (= `--color-link`), centred. The texts equal the local image blocks' `alt`:
  - "Pocztówka z kolekcji Zbigniewa Lemiecha"
  - "Archiwalne zdjęcia powojennego Lublina. Źródło Fotopolska.eu"

## Baseline (task 1.1)

Local renders the banner in a 16:6 `cover` box at the full container width: 1312 px at 1440, up to 1408 px from 1536 up. That makes the banner 1.80× upscaled at DPR 1 and 3.61× at DPR 2, with about 40 % of the height cropped. The `sizes` hint said `1200px`, which under-requests the real 1312 px box.

Content images use a hard-coded 768×500 box. That squashes `powojenny-lublin` (box aspect 1.536 against a source of 1.485, a 3.4 % horizontal stretch) and `lublin-lata-20` (1.536 against 1.561).

#### before

| DPR | route | image (class) | source px | request w / q | delivered px | type | bytes | box CSS px | needs (box×DPR) | delivered ≥ need |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | … | jubileusz-100.jpg (featuredImage) | 727×460 | 1080 / 75 | 727×460 | webp | 53.2 KB | 785×416 | 785 | **no** (1.08× upscale) |
| 1 | … | zyczenia-2026.jpg (rowThumb) | 1200×655 | 640 / 75 | 640×349 | webp | 22.1 KB | 190×126 | 190 | yes |
| 1 | …/jubileusz | jubileusz-100.jpg (bannerImage) | 727×460 | 1200 / 75 | 727×460 | webp | 53.2 KB | 1312×492 | 1312 | **no** (1.80× upscale) |
| 1 | …/jubileusz | sbmpp-logo-256.png (authorLogo) | 256×256 | 48 / 75 | 48×48 | webp | 1.5 KB | 36×36 | 36 | yes |
| 1 | …/jubileusz | lublin-lata-20.png (contentImage) | 835×535 | 828 / 75 | 828×531 | webp | 56.7 KB | 768×500 | 768 | yes |
| 1 | …/jubileusz | powojenny-lublin.jpg (contentImage) | 1280×862 | 828 / 75 | 828×558 | webp | 137.7 KB | 768×500 | 768 | yes |
| 1 | …/jubileusz | zyczenia-2026.jpg (relatedImage) | 1200×655 | 640 / 75 | 640×349 | webp | 22.1 KB | 310×193.8 | 310 | yes |
| 1 | …/nowy-rok-2026 | zyczenia-2026.jpg (bannerImage) | 1200×655 | 1200 / 75 | 1200×655 | webp | 44.8 KB | 1312×492 | 1312 | **no** (1.09× upscale) |
| 1 | …/nowy-rok-2026 | sbmpp-logo-256.png (authorLogo) | 256×256 | 48 / 75 | 48×48 | webp | 1.5 KB | 36×36 | 36 | yes |
| 1 | …/nowy-rok-2026 | jubileusz-100.jpg (relatedImage) | 727×460 | 1200 / 75 | 727×460 | webp | 53.2 KB | 310×193.8 | 310 | yes |
| 2 | … | jubileusz-100.jpg (featuredImage) | 727×460 | 1920 / 75 | 727×460 | webp | 53.2 KB | 785×416 | 1570 | **no** (2.16× upscale) |
| 2 | … | zyczenia-2026.jpg (rowThumb) | 1200×655 | 640 / 75 | 640×349 | webp | 22.1 KB | 190×126 | 380 | yes |
| 2 | …/jubileusz | jubileusz-100.jpg (bannerImage) | 727×460 | 3840 / 75 | 727×460 | webp | 53.2 KB | 1312×492 | 2624 | **no** (3.61× upscale) |
| 2 | …/jubileusz | sbmpp-logo-256.png (authorLogo) | 256×256 | 96 / 75 | 96×96 | webp | 3.8 KB | 36×36 | 72 | yes |
| 2 | …/jubileusz | lublin-lata-20.png (contentImage) | 835×535 | 1920 / 75 | 835×535 | webp | 62.7 KB | 768×500 | 1536 | **no** (1.84× upscale) |
| 2 | …/jubileusz | powojenny-lublin.jpg (contentImage) | 1280×862 | 1920 / 75 | 1280×862 | webp | 265.9 KB | 768×500 | 1536 | **no** (1.20× upscale) |
| 2 | …/jubileusz | zyczenia-2026.jpg (relatedImage) | 1200×655 | 828 / 75 | 828×452 | webp | 30.1 KB | 310×193.8 | 620 | yes |
| 2 | …/nowy-rok-2026 | zyczenia-2026.jpg (bannerImage) | 1200×655 | 3840 / 75 | 1200×655 | webp | 44.8 KB | 1312×492 | 2624 | **no** (2.19× upscale) |
| 2 | …/nowy-rok-2026 | sbmpp-logo-256.png (authorLogo) | 256×256 | 96 / 75 | 96×96 | webp | 3.8 KB | 36×36 | 72 | yes |
| 2 | …/nowy-rok-2026 | jubileusz-100.jpg (relatedImage) | 727×460 | 3840 / 75 | 727×460 | webp | 53.2 KB | 310×193.8 | 620 | yes |

## After (tasks 4.2, 4.3)

#### after

| DPR | route | image (class) | source px | request w / q | delivered px | type | bytes | box CSS px | needs (box×DPR) | delivered ≥ need |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | … | jubileusz-100.jpg (featuredImage) | 1920×1215 | 1080 / 90 | 1080×683 | avif | 145.1 KB | 785×416 | 785 | yes |
| 1 | … | zyczenia-2026.jpg (rowThumb) | 1200×655 | 640 / 90 | 640×349 | avif | 28.3 KB | 190×126 | 190 | yes |
| 1 | …/jubileusz | jubileusz-100.jpg (bannerImage) | 1920×1215 | 1080 / 90 | 1080×683 | avif | 145.1 KB | 840×531.2 | 840 | yes |
| 1 | …/jubileusz | sbmpp-logo-256.png (authorLogo) | 256×256 | 48 / 90 | 48×48 | avif | 1.8 KB | 36×36 | 36 | yes |
| 1 | …/jubileusz | lublin-lata-20.png (contentImage) | 835×535 | 640 / 90 | 640×410 | avif | 46.5 KB | 614.4×393.6 | 615 | yes |
| 1 | …/jubileusz | powojenny-lublin.jpg (contentImage) | 1280×862 | 640 / 90 | 640×431 | avif | 110.2 KB | 614.4×413.8 | 615 | yes |
| 1 | …/jubileusz | zyczenia-2026.jpg (relatedImage) | 1200×655 | 640 / 90 | 640×349 | avif | 28.3 KB | 310×193.8 | 310 | yes |
| 1 | …/nowy-rok-2026 | zyczenia-2026.jpg (bannerImage) | 1200×655 | 1080 / 90 | 1080×590 | avif | 48.7 KB | 840×458.9 | 840 | yes |
| 1 | …/nowy-rok-2026 | sbmpp-logo-256.png (authorLogo) | 256×256 | 48 / 90 | 48×48 | avif | 1.8 KB | 36×36 | 36 | yes |
| 1 | …/nowy-rok-2026 | jubileusz-100.jpg (relatedImage) | 1920×1215 | 1080 / 90 | 1080×683 | avif | 145.1 KB | 310×193.8 | 310 | yes |
| 2 | … | jubileusz-100.jpg (featuredImage) | 1920×1215 | 1920 / 90 | 1920×1215 | avif | 326.6 KB | 785×416 | 1570 | yes |
| 2 | … | zyczenia-2026.jpg (rowThumb) | 1200×655 | 640 / 90 | 640×349 | avif | 28.3 KB | 190×126 | 380 | yes |
| 2 | …/jubileusz | jubileusz-100.jpg (bannerImage) | 1920×1215 | 1920 / 90 | 1920×1215 | avif | 326.6 KB | 840×531.6 | 1680 | yes |
| 2 | …/jubileusz | sbmpp-logo-256.png (authorLogo) | 256×256 | 96 / 90 | 96×96 | avif | 4.9 KB | 36×36 | 72 | yes |
| 2 | …/jubileusz | lublin-lata-20.png (contentImage) | 835×535 | 1920 / 90 | 835×535 | avif | 91.9 KB | 614.4×393.6 | 1229 | **no** (1.47× upscale) |
| 2 | …/jubileusz | powojenny-lublin.jpg (contentImage) | 1280×862 | 1920 / 90 | 1280×862 | avif | 297.4 KB | 614.4×413.8 | 1229 | yes |
| 2 | …/jubileusz | zyczenia-2026.jpg (relatedImage) | 1200×655 | 828 / 90 | 828×452 | avif | 36.8 KB | 310×193.8 | 620 | yes |
| 2 | …/nowy-rok-2026 | zyczenia-2026.jpg (bannerImage) | 1200×655 | 1920 / 90 | 1200×655 | avif | 53.1 KB | 840×458.5 | 1680 | **no** (1.40× upscale) |
| 2 | …/nowy-rok-2026 | sbmpp-logo-256.png (authorLogo) | 256×256 | 96 / 90 | 96×96 | avif | 4.9 KB | 36×36 | 72 | yes |
| 2 | …/nowy-rok-2026 | jubileusz-100.jpg (relatedImage) | 1920×1215 | 1920 / 90 | 1920×1215 | avif | 326.6 KB | 310×193.8 | 620 | yes |

The two DPR 2 shortfalls are expected and allowed by the spec:
- `lublin-lata-20.png` is archival, so its 835 px source must not be altered.
- `zyczenia-2026.jpg` is out of scope for upscaling; see its note below.

Content-image aspect is now exact: box/source is 1.485/1.485 and 1.561/1.561.

### Spec scenarios

| Requirement / scenario | Result |
|---|---|
| No upscaling at DPR 1, all `<img>` on `/ogloszenia` and the article pages at 1440 | **pass**: every row at DPR 1 delivers at least the box width |
| Banner at DPR 2: naturalWidth ≥ 2 × rendered width | **pass**: 1920 ≥ 1680 (840 px box) |
| Archival files unchanged | **pass**: `git diff --stat` shows neither `lublin-lata-20.png` nor `powojenny-lublin.jpg` |
| Archival never wider than intrinsic | **pass**: rendered 614 px (80 % of the 768 px column) against 835 and 1280 px sources; each also carries inline `max-width: <intrinsic>px` |
| No double compression: `q ≥ 85`, AVIF or WebP | **pass** for every request on page load: `q=90`, `image/avif`. Exception outside this change's ownership: the shared `Lightbox` opened by clicking a content image requests `q=75` (see "Not done") |

### Other breakpoints (not in the spec; checked for regressions)

| Viewport | Banner box | Delivered | Notes |
|---|---|---|---|
| 390×844 @3× | 358×226 (native aspect) | 1200 (need 1074) | content images 286 px wide, captions render; postcard 835 < 860, archival cap |
| 900×900 @1× | 600×380 | 640 (need 600) | featured card 598 px gets 640; it requested 461–595 before the `sizes` fix |
| 900×900 @2× | 600×380 | 1200 (need 1200) | postcard 835 < 960, archival cap |
| 1920×1080 @2× | 840×532 | 1920 (need 1680) | featured 843 px gets 1920 (need 1686). This case is why the master is 1920 px, not about 1700 |

### Transferred bytes: banner (`jubileusz-100.jpg`, article page, 1440)

| | DPR 1 | DPR 2 |
|---|---|---|
| Before (727 px source, WebP q75) | 53.2 KB, 727×460 delivered | 53.2 KB, 727×460 delivered |
| After (1920 px source, AVIF q90) | 145.1 KB, 1080×683 delivered | 326.6 KB, 1920×1215 delivered |

The payload grows 2.7× at DPR 1 and 6.1× at DPR 2. That is the cost of real pixels: before, both densities received the same 727 px file, which was then stretched up to 3.6×. The repo master is 621 KB (it was 86 KB), but only `/_next/image` variants reach browsers.

At DPR 1, Next picks the 1080 candidate because the 840 px slot falls just above the 828 device size. Adding an 840 or 900 width to `deviceSizes` would trim this further; that is not done here, since it is config churn for a single slot.

Screenshots at DPR 2 (1440 viewport):
- [`evidence/banner-dpr2-before.webp`](evidence/banner-dpr2-before.webp): 1312×492 CSS box, cropped, 3.61× upscale
- [`evidence/banner-dpr2-after.webp`](evidence/banner-dpr2-after.webp): 840×532 native aspect, 1920 px source

## Banner upscale (tasks 3.1–3.3)

- **Tooling, all outside the repo:**
  - Venv in the session scratchpad with `torch 2.15.0+cpu`, `torchvision 0.29.2+cpu` and `spandrel 0.4.2`.
  - Weights `RealESRGAN_x4plus_anime_6B.pth` from the xinntao/Real-ESRGAN v0.2.2.4 release (sha256 `f872d837d3c90ed2e05227bed711af5671a6fd1c9f7d7e91c911a61f155e99da`), in their own directory, loaded through spandrel's restricted unpickler. Python was run with `-I`.
- **Pipeline:**
  1. 727×460 to 2908×1840 with anime_6B: 22 s on CPU.
  2. Lanczos down to **1920×1215**.
  3. Save as JPEG q88, 4:4:4 chroma, progressive.
- **Target width:** the slot is at most 840 px on the article page and 843 px for the listing's featured card at 1920 viewport, so DPR 2 needs at most 1686 px. 1920 px covers that and is also a Next `deviceSizes` step. The original proposal's 2400 px assumed a 1200 px slot, which the native-aspect layout no longer has.

### Visual gate (task 3.3): **PASS**

Each crop compares the original Lanczos-upscaled to 1920 px (left) with the AI output (right), at the delivered 2.64× scale.

| Crop | Finding |
|---|---|
| [`evidence/gate-towers.webp`](evidence/gate-towers.webp) | Trinitarian Tower spire and cupola, cathedral tower, window grid and balustrade are all faithful and much crisper. No invented text. |
| [`evidence/gate-roofline.webp`](evidence/gate-roofline.webp) | Roof planes, dormers and chimneys correspond 1:1 with the source. Ink outlines are firmer, consistent with the illustration's own line-art style. |
| [`evidence/gate-skyline.webp`](evidence/gate-skyline.webp) | The distant skyline gets heavier outlines, but its forms and the "T" sign (present in the source) are preserved. Nothing new is added. |
| [`evidence/gate-facades-right.webp`](evidence/gate-facades-right.webp) | Weakest area: the narrow white facade at the right edge, under 2 % of the frame, turns a smear of windows into irregular ink strokes. It adds no structure that isn't in the source. Acceptable. |

The source is already a stylised, cartoonised illustration, so the model's ink-line bias matches its style. The original stays in git history (`git show 615f479:public/images/ogloszenia/jubileusz-100.jpg`).

## Archival encoding decision (coordinator item 3)

`lublin-lata-20.png` at its full 835 px, as served by `/_next/image` (`w=1920` is capped at intrinsic). Next maps AVIF to sharp quality `q − 20`, so `q=90` produces AVIF 70 at effort 3. AVIF is first in `formats`, so it is what Chrome receives.

| Encoding | Bytes | PSNR (Y) vs original | Grain energy kept | Grain correlation |
|---|---|---|---|---|
| Original PNG (unoptimized) | 810,942 | — | 100 % | 1.000 |
| WebP q90 (fallback) | 138,178 | 41.4 dB | 99.6 % | 0.967 |
| **AVIF q90 (served)** | **94,135** | 38.6 dB | 98.6 % | 0.938 |
| WebP q75 (old) | 64,208 | 34.9 dB | 98.0 % | 0.863 |

The grain metrics are the standard deviation of the luma minus its Gaussian(σ=1) blur, and the correlation of that high-pass with the original's.

[`evidence/archival-encoding-3x.webp`](evidence/archival-encoding-3x.webp) is a lossless 3× nearest-neighbour crop. q75 visibly flattens the paper grain in the sky and on the facade. AVIF q90 keeps it, close to the original even at 3× zoom.

**Decision:** keep the archival images optimized, with no `unoptimized`. Serving the PNG directly would cost 8.6× the bytes for a difference that only shows under magnification. The spec's "AVIF or WebP" line therefore needs no archival exception.

## `zyczenia-2026.jpg` (task 4.4, not changed)

It is a flat vector-style greeting graphic (1200×655) with large serif lettering and Polish diacritics ("Wesołych Świąt i Szczęśliwego Nowego Roku 2026").
- **Before:** banner at 1312 px, 1.09× upscale at DPR 1 and 2.19× at DPR 2.
- **After:** banner at 840 px, no upscale at DPR 1 and **1.40×** at DPR 2. As a listing thumbnail or related card it has ample resolution.

It would benefit only on retina screens, and only mildly. AI upscaling is the wrong tool here because of the risk of mangled glyphs and diacritics. If retina sharpness is wanted, ask for the designer's original export at ≥ 1680 px wide.

## Not done / outside ownership

- **Lightbox (`src/components/ui/Lightbox.tsx`)** requests `q=75`, since it passes no `quality`. Because of `width:auto; height:auto` with 1x/2x candidates capped at intrinsic size, it also shows archival images at half their CSS size on DPR 2. The fix is a one-line `quality={90}` plus sizing in the component, which this change may not edit.
- **Intrinsic sizes** live in a small `IMAGE_SIZES` map in `ArticleContent.tsx`. Unknown files fall back to 1200×800 for the pre-load ratio, and CSS `height: auto` corrects the ratio on load. The durable home for these numbers is the data (`announcements.ts`, owned by sync-live-content) or a server-side read in `[slug]/page.tsx`. That is the owner's call.
- **Column parity:** live's text column is 840 px and local's `.content` is 768 px (48rem), and the local title block aligns to the full container rather than the 840 px column. Content images now follow live's 80 % rule, so they render at 614 px against live's 672. These are not image classes, so they were left alone.
