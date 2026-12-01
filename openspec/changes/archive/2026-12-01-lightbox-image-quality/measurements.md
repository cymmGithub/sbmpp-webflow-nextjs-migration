# Measurements: lightbox-image-quality

## Method

- Local `rm -rf .next && npm run build`, then `next start -p 3112`. The "after" run used a fresh `.next`, so no optimizer cache carried over.
- **Browser:** the chrome-devtools MCP browser was unavailable (its shared profile was locked by another session's Chrome). Instead, a private headless `google-chrome` (temporary `--user-data-dir`) was driven over raw CDP. Viewports were set with `Emulation.setDeviceMetricsOverride`, and the 390×844 run also had `mobile: true` and touch. Each viewport ran in a fresh browser context, so no cached srcset candidate leaked between DPRs.
- **Opening:** the lightbox was opened by clicking the page thumbnail, and the lightbox `<img>` was awaited until `complete && naturalWidth > 0`.
- **Rendered CSS px:** the lightbox `<img>`'s `getBoundingClientRect()`.
- **Delivered px:** `currentSrc` fetched with Chrome's image `Accept` header and decoded with `createImageBitmap`. `naturalWidth` is not used, because it is density-corrected for srcset.
- **Expected CSS w:** min(intrinsic width, 90vw, 90vh × aspect), from the source file's real size.
- **ok:** rendered width within 1 px of expected, and rendered aspect within 1 % of the source.
- **Screenshots:** viewport captures with the lightbox open, under `evidence/`.

## Intrinsic sizes of the lightbox sources (task 1.2)

Read with ImageMagick `identify` from `public/`. No file carries a non-default EXIF orientation.

| lightbox source | px |
|---|---|
| `/images/historia/statut-1.jpg` | 1725x2516 |
| `/images/historia/narutowicza-71__2025.jpg` | 1200x746 |
| `/images/historia/solna-5__2025.jpg` | 579x528 |
| `/images/historia/chopina-8__2025.jpg` | 1205x911 |
| `/images/historia/srodkowa-9__2025.jpg` | 2400x1792 |
| `/images/historia/narutowicza-44__2025.jpg` | 940x792 |
| `/images/historia/solna-4__2025.jpg` | 578x476 |
| `/images/historia/narutowicza-43__2025.jpg` | 1792x2368 |
| `/images/historia/sklodowskiej-38__2025.jpg` | 578x543 |
| `/images/historia/narutowicza-49__2025.jpg` | 553x406 |
| `/images/historia/uniwersytecka-8__2025.jpg` | 1983x1971 |
| `/images/historia/narutowicza-38-42__2025.jpg` | 1600x672 |
| `/images/historia/orla-5__2025.jpg` | 576x503 |
| `/images/historia/konopnicka-9__2025.jpg` | 578x575 |
| `/images/historia/godebskiego-6__2025.jpg` | 1200x817 |
| `/images/historia/orla-3__2025.jpg` | 576x525 |
| `/images/historia/narutowicza-31__2025.jpg` | 2330x2321 |
| `/images/historia/narutowicza-33__2025.jpg` | 2876x1637 |
| `/images/historia/solna-1__2025.jpg` | 578x569 |
| `/images/historia/kalinowszczyzna-66__2025.jpg` | 1200x805 |
| `/images/historia/graniczna-17__2025.jpg` | 578x614 |
| `/images/historia/graniczna-23__2025.jpg` | 576x570 |
| `/images/ogloszenia/lublin-lata-20.png` (blog, already in `IMAGE_SIZES`) | 835x535 |
| `/images/ogloszenia/powojenny-lublin.jpg` (blog, already in `IMAGE_SIZES`) | 1280x862 |

The historia statute thumbnail is `statut-framed.avif`, but the lightbox opens the raw scan `statut-1.jpg`. The sizes above are those of the lightbox file.

## Baseline (task 1.1)

Callers pass made-up sizes: 800×600 for historia and 1000×700 for the blog. The `<Image>` has no `sizes`, so Next emits `1x`/`2x` candidates for those widths, the request uses the default q75, and the CSS is `width: auto; height: auto`. The rendered size is therefore the delivered file's density-corrected size:
- At DPR 1, a large source is capped at the 1x candidate. srodkowa-9 renders at 828 px instead of 1085, and powojenny at 1080 instead of 1203.
- At DPR 2, the browser takes the 2x candidate and divides by 2. The 835 px postcard renders at 417.5 CSS px, half its intrinsic size, and smaller than its own copy on the page behind the overlay. powojenny renders at 640 and srodkowa-9 at 960.
- Every lightbox request is q75, which fails "No double compression" (q ≥ 85) for the lightbox.
- At 390 DPR 3, the 90vw cap hides the problem, but the browser downloads the 2048/1920 `2x` candidate.

#### before

| image | viewport | source px | srcset | request w / q | delivered px | type | bytes | rendered CSS px | expected CSS w | ok | screenshot |
|---|---|---|---|---|---|---|---|---|---|---|---|
| postcard | 1440x900@1 | 835x535 | 1x/2x | 1080 / 75 | 835x535 | avif | 47.3 KB | 835x535 | 835 | yes | [before-postcard-1440x900-dpr1.webp](evidence/before-postcard-1440x900-dpr1.webp) |
| powojenny | 1440x900@1 | 1280x862 | 1x/2x | 1080 / 75 | 1080x727 | avif | 182.4 KB | 1080x727 | 1202.78 | **no** | [before-powojenny-1440x900-dpr1.webp](evidence/before-powojenny-1440x900-dpr1.webp) |
| statut | 1440x900@1 | 1725x2516 | 1x/2x | 828 / 75 | 828x1208 | avif | 87.0 KB | 555.19x810 | 555.35 | yes | [before-statut-1440x900-dpr1.webp](evidence/before-statut-1440x900-dpr1.webp) |
| srodkowa-9 | 1440x900@1 | 2400x1792 | 1x/2x | 828 / 75 | 828x618 | avif | 28.8 KB | 828x618 | 1084.82 | **no** | [before-srodkowa-9-1440x900-dpr1.webp](evidence/before-srodkowa-9-1440x900-dpr1.webp) |
| postcard | 1440x900@2 | 835x535 | 1x/2x | 2048 / 75 | 835x535 | avif | 47.3 KB | 417.5x267.5 | 835 | **no** | [before-postcard-1440x900-dpr2.webp](evidence/before-postcard-1440x900-dpr2.webp) |
| powojenny | 1440x900@2 | 1280x862 | 1x/2x | 2048 / 75 | 1280x862 | avif | 236.8 KB | 640x431 | 1202.78 | **no** | [before-powojenny-1440x900-dpr2.webp](evidence/before-powojenny-1440x900-dpr2.webp) |
| statut | 1440x900@2 | 1725x2516 | 1x/2x | 1920 / 75 | 1725x2516 | avif | 395.0 KB | 555.34x810 | 555.35 | yes | [before-statut-1440x900-dpr2.webp](evidence/before-statut-1440x900-dpr2.webp) |
| srodkowa-9 | 1440x900@2 | 2400x1792 | 1x/2x | 1920 / 75 | 1920x1434 | avif | 159.3 KB | 960x717 | 1084.82 | **no** | [before-srodkowa-9-1440x900-dpr2.webp](evidence/before-srodkowa-9-1440x900-dpr2.webp) |
| postcard | 390x844@3 | 835x535 | 1x/2x | 2048 / 75 | 835x535 | avif | 47.3 KB | 350.98x224.89 | 351 | yes | [before-postcard-390x844-dpr3.webp](evidence/before-postcard-390x844-dpr3.webp) |
| powojenny | 390x844@3 | 1280x862 | 1x/2x | 2048 / 75 | 1280x862 | avif | 236.8 KB | 350.98x236.38 | 351 | yes | [before-powojenny-390x844-dpr3.webp](evidence/before-powojenny-390x844-dpr3.webp) |
| statut | 390x844@3 | 1725x2516 | 1x/2x | 1920 / 75 | 1725x2516 | avif | 395.0 KB | 350.98x511.94 | 351 | yes | [before-statut-390x844-dpr3.webp](evidence/before-statut-390x844-dpr3.webp) |
| srodkowa-9 | 390x844@3 | 2400x1792 | 1x/2x | 1920 / 75 | 1920x1434 | avif | 159.3 KB | 350.97x262.14 | 351 | yes | [before-srodkowa-9-390x844-dpr3.webp](evidence/before-srodkowa-9-390x844-dpr3.webp) |

## After (task 3.1)

Callers now pass the real sizes. The blog uses `imageSize()`, and historia uses the new `lightboxSize` field on each photo. The lightbox `<Image>` gets `quality={90}` and one length, `min(Wpx, 90vw, calc(90vh * W / H))`, used both as its inline CSS `width` (with `height: auto`) and as its `sizes`:
- **Width:** the rendered size no longer depends on which candidate arrived.
- **`sizes`:** Next emits `w` candidates (640w…3840w), and Chrome picks one for the real box. The statute at 1440 DPR 1 fetches w=640 for its 555 px box; `sizes="90vw"` would fetch 1920.

#### after: the four images from 1.1, with screenshots

| image | viewport | source px | srcset | request w / q | delivered px | type | bytes | rendered CSS px | expected CSS w | ok | screenshot |
|---|---|---|---|---|---|---|---|---|---|---|---|
| statut | 1440x900@1 | 1725x2516 | `sizes` w | 640 / 90 | 640x933 | avif | 96.0 KB | 555.34x809.58 | 555.35 | yes | [after-statut-1440x900-dpr1.webp](evidence/after-statut-1440x900-dpr1.webp) |
| srodkowa-9 | 1440x900@1 | 2400x1792 | `sizes` w | 1200 / 90 | 1200x896 | avif | 106.3 KB | 1084.81x809.98 | 1084.82 | yes | [after-srodkowa-9-1440x900-dpr1.webp](evidence/after-srodkowa-9-1440x900-dpr1.webp) |
| powojenny | 1440x900@1 | 1280x862 | `sizes` w | 1920 / 90 | 1280x862 | avif | 297.4 KB | 1202.78x809.98 | 1202.78 | yes | [after-powojenny-1440x900-dpr1.webp](evidence/after-powojenny-1440x900-dpr1.webp) |
| postcard | 1440x900@1 | 835x535 | `sizes` w | 1080 / 90 | 835x535 | avif | 91.9 KB | 835x535 | 835 | yes | [after-postcard-1440x900-dpr1.webp](evidence/after-postcard-1440x900-dpr1.webp) |
| statut | 1440x900@2 | 1725x2516 | `sizes` w | 1200 / 90 | 1200x1750 | avif | 352.3 KB | 555.34x809.88 | 555.35 | yes | [after-statut-1440x900-dpr2.webp](evidence/after-statut-1440x900-dpr2.webp) |
| srodkowa-9 | 1440x900@2 | 2400x1792 | `sizes` w | 3840 / 90 | 2400x1792 | avif | 384.0 KB | 1084.81x809.98 | 1084.82 | yes | [after-srodkowa-9-1440x900-dpr2.webp](evidence/after-srodkowa-9-1440x900-dpr2.webp) |
| powojenny | 1440x900@2 | 1280x862 | `sizes` w | 3840 / 90 | 1280x862 | avif | 297.4 KB | 1202.78x809.98 | 1202.78 | yes | [after-powojenny-1440x900-dpr2.webp](evidence/after-powojenny-1440x900-dpr2.webp) |
| postcard | 1440x900@2 | 835x535 | `sizes` w | 1920 / 90 | 835x535 | avif | 91.9 KB | 835x535 | 835 | yes | [after-postcard-1440x900-dpr2.webp](evidence/after-postcard-1440x900-dpr2.webp) |
| statut | 390x844@3 | 1725x2516 | `sizes` w | 1080 / 90 | 1080x1575 | avif | 288.9 KB | 351x511.88 | 351 | yes | [after-statut-390x844-dpr3.webp](evidence/after-statut-390x844-dpr3.webp) |
| srodkowa-9 | 390x844@3 | 2400x1792 | `sizes` w | 1080 / 90 | 1080x806 | avif | 84.5 KB | 351x261.94 | 351 | yes | [after-srodkowa-9-390x844-dpr3.webp](evidence/after-srodkowa-9-390x844-dpr3.webp) |
| powojenny | 390x844@3 | 1280x862 | `sizes` w | 1080 / 90 | 1080x727 | avif | 251.5 KB | 351x236.27 | 351 | yes | [after-powojenny-390x844-dpr3.webp](evidence/after-powojenny-390x844-dpr3.webp) |
| postcard | 390x844@3 | 835x535 | `sizes` w | 1080 / 90 | 835x535 | avif | 91.9 KB | 351x224.89 | 351 | yes | [after-postcard-390x844-dpr3.webp](evidence/after-postcard-390x844-dpr3.webp) |

#### after: every lightbox image (numbers only)

All 24 lightbox sources, 22 historia and 2 blog, were opened at each viewport. The expected sizes come from the files on disk, not from the sizes added in code. All **72/72** rows pass every check:
- rendered width within 1 px of min(intrinsic, 90vw, 90vh × aspect)
- aspect within 1 %
- q90
- AVIF
- inside the viewport, with no horizontal overflow
- the lightbox requested the right file
- delivered px ≥ min(rendered × DPR, source)

| lightbox file | source px | 1440x900@1 CSS px · delivered px · w | 1440x900@2 CSS px · delivered px · w | 390x844@3 CSS px · delivered px · w |
|---|---|---|---|---|
| `statut-1.jpg` | 1725x2516 | 555.34x809.58 · 640x933 · 640 | 555.34x809.88 · 1200x1750 · 1200 | 351x511.88 · 1080x1575 · 1080 |
| `narutowicza-71__2025.jpg` | 1200x746 | 1200x746 · 1200x746 · 1200 | 1200x746 · 1200x746 · 3840 | 351x218.06 · 1080x671 · 1080 |
| `solna-5__2025.jpg` | 579x528 | 579x528 · 579x528 · 640 | 579x528 · 579x528 · 1200 | 351x320.08 · 579x528 · 1080 |
| `chopina-8__2025.jpg` | 1205x911 | 1071.39x809.48 · 1080x816 · 1080 | 1071.39x809.98 · 1205x911 · 3840 | 351x265.19 · 1080x816 · 1080 |
| `srodkowa-9__2025.jpg` | 2400x1792 | 1084.81x809.98 · 1200x896 · 1200 | 1084.81x809.98 · 2400x1792 · 3840 | 351x261.94 · 1080x806 · 1080 |
| `narutowicza-44__2025.jpg` | 940x792 | 940x792 · 940x792 · 1080 | 940x792 · 940x792 · 1920 | 351x295.73 · 940x792 · 1080 |
| `solna-4__2025.jpg` | 578x476 | 578x476 · 578x476 · 640 | 578x476 · 578x476 · 1200 | 351x289.05 · 578x476 · 1080 |
| `narutowicza-43__2025.jpg` | 1792x2368 | 612.97x810 · 640x846 · 640 | 612.97x809.98 · 1792x2368 · 1920 | 351x463.77 · 1080x1427 · 1080 |
| `sklodowskiej-38__2025.jpg` | 578x543 | 578x543 · 578x543 · 640 | 578x543 · 578x543 · 1200 | 351x329.73 · 578x543 · 1080 |
| `narutowicza-49__2025.jpg` | 553x406 | 553x406 · 553x406 · 640 | 553x406 · 553x406 · 1200 | 351x257.69 · 553x406 · 1080 |
| `uniwersytecka-8__2025.jpg` | 1983x1971 | 814.92x810 · 828x823 · 828 | 814.92x809.83 · 1920x1908 · 1920 | 351x348.72 · 1080x1073 · 1080 |
| `narutowicza-38-42__2025.jpg` | 1600x672 | 1296x544.31 · 1600x672 · 1920 | 1296x544.31 · 1600x672 · 3840 | 351x147.55 · 1080x454 · 1080 |
| `orla-5__2025.jpg` | 576x503 | 576x503 · 576x503 · 640 | 576x503 · 576x503 · 1200 | 351x306.52 · 576x503 · 1080 |
| `konopnicka-9__2025.jpg` | 578x575 | 578x575 · 578x575 · 640 | 578x575 · 578x575 · 1200 | 351x349.17 · 578x575 · 1080 |
| `godebskiego-6__2025.jpg` | 1200x817 | 1189.7x809.98 · 1200x817 · 1200 | 1189.7x809.98 · 1200x817 · 3840 | 351x238.88 · 1080x735 · 1080 |
| `orla-3__2025.jpg` | 576x525 | 576x525 · 576x525 · 640 | 576x525 · 576x525 · 1200 | 351x319.92 · 576x525 · 1080 |
| `narutowicza-31__2025.jpg` | 2330x2321 | 813.14x810 · 828x825 · 828 | 813.14x810 · 1920x1913 · 1920 | 351x349.69 · 1080x1076 · 1080 |
| `narutowicza-33__2025.jpg` | 2876x1637 | 1296x737.77 · 1920x1093 · 1920 | 1296x737.67 · 2876x1637 · 3840 | 351x199.88 · 1080x615 · 1080 |
| `solna-1__2025.jpg` | 578x569 | 578x569 · 578x569 · 640 | 578x569 · 578x569 · 1200 | 351x345.53 · 578x569 · 1080 |
| `kalinowszczyzna-66__2025.jpg` | 1200x805 | 1200x805 · 1200x805 · 1200 | 1200x805 · 1200x805 · 3840 | 351x235.63 · 1080x725 · 1080 |
| `graniczna-17__2025.jpg` | 578x614 | 578x614 · 578x614 · 640 | 578x614 · 578x614 · 1200 | 351x372.86 · 578x614 · 1080 |
| `graniczna-23__2025.jpg` | 576x570 | 576x570 · 576x570 · 640 | 576x570 · 576x570 · 1200 | 351x347.34 · 576x570 · 1080 |
| `powojenny-lublin.jpg` | 1280x862 | 1202.78x809.98 · 1280x862 · 1920 | 1202.78x809.98 · 1280x862 · 3840 | 351x236.27 · 1080x727 · 1080 |
| `lublin-lata-20.png` | 835x535 | 835x535 · 835x535 · 1080 | 835x535 · 835x535 · 1920 | 351x224.89 · 835x535 · 1080 |

#### after: prev/next navigation

The lightbox reuses one `<img>` while navigating, so arrow-key navigation was checked separately:
- On `/historia`, the statute was opened, then → was pressed through all 22 photos, wrapping back to the statute, then ← once (wrapping to the last photo).
- On `/ogloszenia/jubileusz`, the same was done for postcard → powojenny.
- Each step waited until the expected file had loaded.

Across the three viewports, **84/84 steps pass**: rendered width within 1 px of the expected width, aspect within 1 %, and q90. Example at 1440 DPR 2:
- statute 555.34×809.88
- → narutowicza-71 1200×746
- → … → graniczna-23 576×570
- → statute 555.34×809.88
- ← graniczna-23 576×570

#### after: page images at 1440×900, DPR 1

Lazy images were forced eager and awaited. **Source px** is decoded from the original file under `public/`. Source-limited means the source is narrower than the drawn picture width, which is the box for `fill` and the cover-scaled width for `cover`.

| route | image (class) | object-fit | source px | request w / q | delivered px | type | box CSS px | delivered ≥ min(box, source) | source-limited |
|---|---|---|---|---|---|---|---|---|---|
| /ogloszenia | walne-zgromadzenie.jpg (featuredImage) | cover | 700x525 | 1080 / 90 | 700x525 | avif | 776x416 | yes | **yes**, 1.109× |
| /ogloszenia | jubileusz-100.jpg (rowThumb) | cover | 1920x1215 | 640 / 90 | 640x405 | avif | 190x126 | yes | no |
| /ogloszenia/jubileusz | jubileusz-100.jpg (bannerImage) | fill | 1920x1215 | 1080 / 90 | 1080x683 | avif | 840x531.2 | yes | no |
| /ogloszenia/jubileusz | sbmpp-logo-256.png (authorLogo) | fill | 256x256 | 48 / 90 | 48x48 | avif | 36x36 | yes | no |
| /ogloszenia/jubileusz | lublin-lata-20.png (contentImage) | fill | 835x535 | 640 / 90 | 640x410 | avif | 614.4x393.6 | yes | no |
| /ogloszenia/jubileusz | powojenny-lublin.jpg (contentImage) | fill | 1280x862 | 640 / 90 | 640x431 | avif | 614.4x413.8 | yes | no |
| /ogloszenia/jubileusz | walne-zgromadzenie.jpg (relatedImage) | cover | 700x525 | 640 / 90 | 640x480 | avif | 306.3x191.4 | yes | no |
| /ogloszenia/walne-zgromadzenie | walne-zgromadzenie.jpg (bannerImage) | fill | 700x525 | 1080 / 90 | 700x525 | avif | 840x630 | yes | **yes**, 1.2× |
| /ogloszenia/walne-zgromadzenie | sbmpp-logo-256.png (authorLogo) | fill | 256x256 | 48 / 90 | 48x48 | avif | 36x36 | yes | no |
| /ogloszenia/walne-zgromadzenie | jubileusz-100.jpg (relatedImage) | cover | 1920x1215 | 640 / 90 | 640x405 | avif | 306.3x191.4 | yes | no |

## Source-limited images

`walne-zgromadzenie.jpg` is 700×525 and byte-identical to the file live serves: sha256 `065f3cb8…e38a`, 34 509 B, for both `public/images/ogloszenia/walne-zgromadzenie.jpg` and `cdn.prod.website-files.com/…/6a28240443915cebd9c0e57d_walne0.jpg`. No larger source exists. Live was measured with the same harness, at 1440×900 DPR 1, with the same 15 px scrollbar (`clientWidth` 1425 on both).

| slot | local CSS px | local upscale (DPR 1) | live CSS px | live upscale |
|---|---|---|---|---|
| article banner, `/ogloszenia/walne-zgromadzenie` | 840×630 | **1.20×** | 840×630.5 | 1.20× |
| featured card, `/ogloszenia` | 776×416 (`cover`) | **1.109×** | 648.5×428 (`object-fit: fill`) | 0.93× (no upscale) |

Both local factors are ≤ 1.25. The banner matches live exactly.

The featured card is wider locally than on live. Matching live is design item D6, which is not approved, so this change leaves it alone.

**Discrepancies with design.md:**
- design.md gives live's card as 656 px. This harness measured 648.5 px in a 1425 px content width.
- Live draws the card with `object-fit: fill`: the 4:3 photo in a 1.515:1 box is stretched about 13.6 % horizontally.

## Spec scenarios (delta `blog-image-rendering`)

| requirement / scenario | result | evidence |
|---|---|---|
| No upscaling at DPR 1 / Article page | pass: every `<img>` on `/ogloszenia/jubileusz` delivers ≥ min(box, source) | page table |
| No upscaling at DPR 1 / Listing page | pass, featured card included | page table |
| No upscaling at DPR 1 / Source-limited image | pass: walne banner 1.20×, featured card 1.109×, live sizes recorded | table above |
| No double compression / Optimised image request | pass: every page request is q90 `image/avif` | page table |
| No double compression / Lightbox request | pass: postcard and powojenny lightbox requests are q90 `image/avif`. Before: q75 | after tables |
| Lightbox full size / Retina display | pass: the postcard renders at 835×535 at 1440 DPR 2, aspect 1.5608 vs 1.561. Before: 417.5×267.5 | `evidence/after-postcard-1440x900-dpr2.webp` vs `before-…` |
| Lightbox full size / Phone | pass: all 24 images render at 351 px = min(intrinsic, 351), the smallest source being 553 px, with no overflow | all-images table, `evidence/after-*-390x844-dpr3.webp` |
| Lightbox full size / Historia statute scan | pass: 555.34×809.88 at 1440 DPR 2, expected 555.35; true aspect; q90 AVIF; 1200×1750 delivered for a 1111 px need | `evidence/after-statut-1440x900-dpr2.webp` |
