# Measurements: blog-layout-parity

## Method

- **Server:** local `next build` and `next start` on :3113. The baseline was built from `cc69f00` before any edit; the "after" build is the committed code.
- **Browser:** a private headless `google-chrome` with a temporary `--user-data-dir`, driven over raw CDP. Each run used a fresh browser context.
  - Viewports were set with `Emulation.setDeviceMetricsOverride`: 1440×900 at DPR 1 (plus DPR 2 for the image checks), 768×1024 at DPR 2, and 390×844 at DPR 3 with `mobile: true` and touch.
  - Before measuring, every `img.loading` was forced to `eager`. The page was scrolled through to fire reveal interactions, then the run waited for every image, `img.decode()` and `document.fonts.ready`.
- **Scrollbars:** hidden in every run except the one reconciliation run below, so live and local are compared under identical conditions. With scrollbars hidden the content width is 1440; with them shown it is 1425.
- **Values:** boxes are `getBoundingClientRect()` in document coordinates, and styles are `getComputedStyle`. Breakpoint behaviour comes from live's stylesheet (`sbmpp-site-e95b6b.webflow.shared.90e46b035.min.css`), media queries included, not from two samples.
- **Delivered px:** the decoded size of the file at `currentSrc`, fetched with an image `Accept` header and decoded with `createImageBitmap`. `naturalWidth` is not used, because it is density-corrected for `w` srcsets.
- **Accessibility:** checked with `Accessibility.getFullAXTree`.
- Raw data is in the worker's scratchpad and is not committed: `before.json`, `after.json`, `verify.json`, `lightbox.json`, `scroll.json`.

### Screenshot note

Full-page captures made with `captureBeyondViewport` left some lazily rasterised AVIF images blank, because Chrome defers off-viewport image decodes during raster. This affects the `before-local-*` screenshots: the jubileusz banner at 1440, and several images at 390. The images *were* loaded and decoded; the JSON measurements confirm it.

The `after-local-*` screenshots were taken with the viewport resized to the full page height, and every image paints in them (checked by sampling pixels inside each image box). The `before-live-*` screenshots are unaffected.

## Live reference (www.sbmpp.lublin.pl)

### Article (`.news-content`, 840 px column, `text-align: center`)

The order is title, then description and date, then banner, then body. **Local had the banner first.**

| Element | Live rule | 1440 box |
|---|---|---|
| Title `h1.display-heading-2` | 4.2rem / 600 / 1.15em. 4rem at ≤991, 3.5rem at ≤767, `calc(.75rem + 11vw)` with `margin-bottom: 1rem` at ≤479 | 300,168 840×77.3 |
| Description `.paragraph-20` | 1.375rem / 1.4em, `#161616`, margin 10px 0, centred. 1.25rem at ≤991 | 505.5,255.3 429×30.8 |
| Date `.ogloszenia-header-date` | 1rem / 1.5rem, `#49494b`, `margin-bottom: 1rem`. .875rem / 1.375rem at ≤767 | 683.8,304.1 72.3×24 |
| Description–date wrapper | flex column, centred, gap .5rem | |
| Banner | `margin-top: 24px` after the date, so the date-to-banner gap is 40 px | 300,368.1 840×532.2 |

### Related section (`.section-ogloszenia-pozostale`)

- **Section:** padding 4rem 0 (5rem at ≤991).
- **Heading:** an `h2` set to `display: none`, inside a wrapper with `margin-bottom: 1.5rem`.
- **Grid:** 3 columns, gap 3rem. At ≤991 it is 2 columns with gap 2rem, at ≤767 the gap is 1.25rem, and at ≤479 it is 1 column.
- **Card:** a 1px `#6f6c67` border with no background. The image is 3:2 with `cover`. The text block has padding 0 2rem 2rem, or 1.25rem at ≤991.
- **Card text:**
  - Date: .875rem, `#6f6c67`, `margin-bottom: 1rem`.
  - Title: 1.4rem / 400 / 1.25em, or 1.25rem at ≤767.
  - Description: 1rem / 1.5rem, `#49494b`, or .875rem / 1.375rem at ≤767.
  - "Przejdź": 1rem / 500, `#49494b`, padding .5rem 0, gap .5rem. The icon is the 16 px `arrow_outward` at opacity .8.
- **1440 card:** 405.3×506.9 (jubileusz page).

### Listing (`.uui-blog03`)

- **Featured item:** a grid of `1fr 1fr`, gap 0, `align-items: center`. At ≤767 it stacks.
- **Featured image wrapper:** `padding-top: 66%`, or 75% at ≤991. The image has a 1px black border and **`object-fit: fill`**.
- **Featured box:** **656×433** with scrollbars hidden, and **648.5×428** with a scrollbar (content width 1425). At 768 it is 320×240; at 390 it is 358×268.5.
- **Author line** (featured and list items alike), **below the description**:
  - flex, centred, `margin-top: 1.5rem`;
  - logo `sbmpp-logo.svg` at 3.8rem×2.5rem (60.8×40) with `scale-down` and `margin-right: .75rem`;
  - author name .875rem / 600, `#101828`;
  - date .875rem / 1.5, `#475467`.
- **No** "Czytaj dalej" and **no** "Starsze ogłoszenia".

## Before and after (local, 1440×900, DPR 1)

| Item | Before | After | Live |
|---|---|---|---|
| Article header | title 40 px/400 left-aligned at x=64, w=1312, **below** the banner; logo and "Zarząd SBMPP" | title, description, date, centred in the 840 column, **above** the banner; no logo, no author | same as after |
| Title box | 64,771 1312×44 | **300,200 840×77.3** | 300,168 840×77.3 |
| Description and date boxes | — | 505.5,287.3 429×30.8 and 683.8,336.1 72.3×24 | 505.5,255.3 429×30.8 and 683.8,304.1 72.3×24 |
| Text column `.content` | 336, w=768 | **300, w=840** | 300, w=840 |
| Related heading | visible, 24 px | visually hidden (clipped 1×1), present in the accessibility tree | `display:none` |
| Related card | 310×280.6, tan, title and date | **405.3×506.9**: date, title, description, "Przejdź" | 405.3×506.9 |
| Related card inner boxes | — | date 63.3×24, title 211.2×28, description 339.3×72, button 78×40, all at x=97 | identical |
| Body to related grid | — | 152 px | 152 px |
| Listing labels | "Czytaj dalej", "Starsze ogłoszenia" | none | none |
| Listing author and date | above the title, uppercase brass | below the description: logo, author, date | same |
| Byline boxes | — | wrapper 167.4×45, logo 60.8×40, author 94.6×24 | identical |
| Featured image box | 785×416, cover | **654×432.3**, cover (wrapper 655×432.3) | 656×433, fill |
| Featured image box with a scrollbar (1425 content) | — | **646.5×427.3** | 648.5×428 |

The vertical offset of +32 px on the article page comes from the section's `padding-top` (local 200, live 168). It is outside this change; see "Remaining drift".

### 768 and 390

- **Article, 390:**
  - The header (title, description, date) is **identical to live**: title 54.9 px, box 11.2,128 367.6×126.3; live is 11.2,120 367.6×126.3.
  - The banner, column and related card are 9.6 px narrower than live's. The cause is global `.container` padding, 1rem at ≤479 against live's 0.7rem.
  - The header alone gets live's inset (see "Narrow phones").
- **Article, 768:**
  - The fonts and every inner related-card box match live.
  - Local's container is 600 px (global `.container` `max-width: 728px` at ≤991) against live's 704. So the column, banner and cards are narrower, and the "Walne Zgromadzenie" title wraps to two lines.
- **Listing, 390:** the featured box is 356×266 against live's 358×268.5 (4:3, matching live's 75%), and the byline boxes are identical.
- **Listing, 768:** the featured card stacks: the image is 598×447.5 at 4:3, the panel sits below it, and the image is not cropped. Live keeps two columns, 320×240; see deviation 3.

### Narrow phones (320–480)

The first fix used live's title size, `calc(.75rem + 11vw)` at ≤479, but kept local's wider 1rem container padding.

- At 320 px, "Zgromadzenie" (309 px at 47.2 px) then overflowed the page: `scrollWidth` 325 against 320.
- At 360 and 390 it spilled past the header box into the padding.

The header now takes live's 0.7rem inset at ≤479 (`margin: 0 -0.3rem`), so the title wraps exactly as on live. The banner and body keep the local container.

| Width | Page `scrollWidth` | h1 `scrollWidth` / `clientWidth` (local) | Live h1 |
|---|---|---|---|
| 320 | 320 = viewport | 309 / 298 for walne (the same overflow-into-padding as live), 298 / 298 for jubileusz | 309 / 298 |
| 360 | 360 | 338 / 338 | 338 / 338 |
| 390 | 390 | 368 / 368 | fits |
| 479 | 479 | 457 / 457, 64.69 px | same rule |
| 480 | 480 | 416 / 416, 56 px (3.5rem) | same rule |

### Featured card from 992 to 1300 (two columns)

| Width | Local image cell | Live image | Panel height (local) | Notes |
|---|---|---|---|---|
| 1000 | 435×359.4 | 436×287.8 | 359.4 | panel taller than the 66 % box, so the cell stretches |
| 1024 | 447×359.4 | 448×295.7 | 359.4 | same |
| 1100 | 485×320.1 | 486×320.8 | 320.1 | matches live |
| 1200 | 535×353.1 | 536×353.8 | 353.1 | matches live |
| 1300 | 585×386.1 | 586×386.8 | 386.1 | matches live |

- No width scrolls sideways: `scrollWidth` equals `clientWidth` at every width.
- At 1000–1024 `cover` trims the sides instead of the top and bottom: about 32 source px per side, 4.6 % each. Only the outermost chair edges are cut; the table and all figures stay in frame (checked at 1024).

## Spec scenarios

### `blog-layout`

| Scenario | 1440 | 390 (and 768) |
|---|---|---|
| Header content (jubileusz, walne) | **pass**. The header text is title, description, date (DOM order `articleTitle`, `articleDescription`, `articleDate`). It has 0 `<img>`, and "Zarząd SBMPP" is absent | **pass** at both |
| Column width at 1440 | **pass**. `.content` is 840.0 wide (Δ0). The title's left edge is 300 and the column's is 300 (Δ0). Both articles | n/a |
| Related card (jubileusz) | **pass**. The card links to `/ogloszenia/walne-zgromadzenie` and shows "01.01.2026", "Walne Zgromadzenie", the description, and "Przejdź". The heading "Pozostałe ogłoszenia" is clipped `rect(0,0,0,0)` at 1×1. In the AX tree it is `heading`, level 3, not ignored. There are no nested `<a>` | **pass** at both |
| Listing labels and meta order | **pass**. Neither label is in `innerText` or the HTML. In both cards the byline follows the description in DOM order, and its top is below the description's bottom (670.8 > 646.8 and 1016.6 > 992.6) | **pass** at both |
| Featured image box | **pass**. 654×432.3 against live's 656×433 (Δw −2, Δh −0.7), and 646.5×427.3 against 648.5×428 with a scrollbar. Computed `object-fit: cover`. Delivered 700×525 ≥ min(654, 700) | n/a (box: see 768/390 above) |

### `blog-image-rendering`

At 1440×900, DPR 1, decoded pixels of `currentSrc`:

| Route | Image | Source | Box | Request w / q | Delivered | Delivered ≥ min(box, source) |
|---|---|---|---|---|---|---|
| `/ogloszenia` | walne-zgromadzenie.jpg (featured) | 700×525 | 654×432.3 | 750 / 90 | 700×525 AVIF | yes (700 ≥ 654) |
| `/ogloszenia` | jubileusz-100.jpg (row thumb) | 1920×1215 | 190×126 | 640 / 90 | 640×405 AVIF | yes |
| `/ogloszenia/jubileusz` | jubileusz-100.jpg (banner) | 1920×1215 | 840×531.2 | 1080 / 90 | 1080×683 AVIF | yes |
| `/ogloszenia/jubileusz` | lublin-lata-20.png | 835×535 | **672**×431 (was 614.4) | 750 / 90 | 750×481 AVIF | yes |
| `/ogloszenia/jubileusz` | powojenny-lublin.jpg | 1280×862 | **672**×452.5 (was 614.4) | 750 / 90 | 750×505 AVIF | yes |
| `/ogloszenia/jubileusz` | walne-zgromadzenie.jpg (related) | 700×525 | 403.3×268.9 | 640 / 90 | 640×480 AVIF | yes |
| `/ogloszenia/walne-zgromadzenie` | walne-zgromadzenie.jpg (banner) | 700×525 | 840×630 | 1080 / 90 | 700×525 AVIF | **source-limited** (700 = source) |
| `/ogloszenia/walne-zgromadzenie` | jubileusz-100.jpg (related) | 1920×1215 | 403.3×268.9 | 640 / 90 | 640×405 AVIF | yes |

The SVGs (navbar logo, badge, byline logo) are vector and are left out.

**Source-limited images:**

| Image | Where | Source | Rendered | DPR-1 upscale | Live renders it at |
|---|---|---|---|---|---|
| `walne-zgromadzenie.jpg` | 840 px article banner | 700 px | 840 px | **1.20** (≤ 1.25) | 840×630.5 from the same 700 px file, including a 1px border |
| `walne-zgromadzenie.jpg` | featured card | 700 px | 654 px | none; no longer source-limited (was 1.12 at 785 px) | 656×433, stretched by `fill` |

Other requirements:

- **Banner native aspect:** jubileusz 840×531.2 is 1.5813 against a source ratio of 1.5802 (0.07 %), and walne is 1.3333 against 1.3333. Both are ≤ 840 and centred. **Pass.**
- **Banner sharp at DPR 2:** jubileusz delivers 1920×1215 decoded, against a need of 2×840 = 1680. **Pass.** `naturalWidth` reports 839 here only because it is density-corrected for the 1920w candidate.
- **Content images keep aspect and credit:** the postcard is 1.5593 against 1.5607 and powojenny 1.4852 against 1.4849, both within 0.1 %. Both figcaptions are present ("Pocztówka z kolekcji Zbigniewa Lemiecha", "Archiwalne zdjęcia powojennego Lublina. Źródło Fotopolska.eu"). **Pass** at 1440, 768 and 390.
- **Archival images:** they render at 672 px, below both intrinsic widths (835 and 1280), and inline `max-width` is still 835px and 1280px. The `git diff --stat` for the commit touches nothing under `public/`. **Pass.**
- **No double compression:** every `/_next/image` request on all three routes at all four viewports uses `q=90` and returns `image/avif`. **Pass.**
- **Lightbox at full size:** the lightbox opens at full size; full figures are in the table below. **Pass.**

Lightbox sizes (jubileusz page; the expected CSS width is min(intrinsic, 90vw, 90vh × aspect)):

| Viewport | Postcard (835×535) | Powojenny (1280×862) | Request q | Overflow |
|---|---|---|---|---|
| 1440×900, DPR 1 | 835×535 CSS | 1202.8×810 CSS (90vh × aspect) | 90, AVIF | none |
| 1440×900, DPR 2 | **835**×535 CSS, decoded 835×535 | 1202.8×810, decoded 1280×862 | 90, AVIF | none |
| 390×844, DPR 3 | **351**×224.9 CSS | 351×236.3 | 90, AVIF | none |

### Current specs that must not regress (other than the two above)

- **`article-rich-content`:** walne still renders `<ol>` with 2 items, then `<ol start="3">` with 10, the same as live. The content-block rendering code is unchanged.
- **`live-content-parity`, listing parity:** both list `walne-zgromadzenie`, then `jubileusz`.
- **`live-content-parity`, text diff:** normalised `main` text against live's body, on `/ogloszenia`, `/ogloszenia/jubileusz` and `/ogloszenia/walne-zgromadzenie`.
  - Apart from live's nav and footer (live has no `<main>`), the only difference is the visually hidden "Pozostałe ogłoszenia" in local's text. It is intentional (Decision 3); live's copy is `display:none`, so it is not in live's `innerText`.
  - This change removes the earlier drifts O5, J1, J4 (heading visibility), J5 and W2.
- **`mobile-layout`:** it covers only `/schemat-organizacyjny`. The blog pages were checked separately at 320–480 (above).

### `text-readability`

| Check | Result |
|---|---|
| Article paragraphs and list items | all `rgb(48, 47, 45)`; contrast 13.37:1 on white (jubileusz and walne, every viewport) |
| Featured description on tan | `rgb(48, 47, 45)` on `rgb(235, 233, 210)`, 10.9:1 |
| Archive-row description | `rgb(48, 47, 45)` |

New meta colours, from live (Decision 1):

| Colour | Use | Contrast |
|---|---|---|
| `#101828` | byline author | 17.75:1 on white, 14.47:1 on tan |
| `#475467` | byline date | 7.69:1 on white, 6.27:1 on tan |
| `#49494b` | article date, related description and button | 8.98:1 on white |
| `#6f6c67` | related date | 5.23:1 on white |
| `#161616` | article description | 18.1:1 on white |

## Deviations from live and the design

1. **Header moved above the banner.** Live's 840 column runs title, then description and date, then banner. The design's Goals ask for "live's structure", so the header now precedes the banner inside `ArticleContent.tsx`. The banner's own CSS is unchanged, so the native-aspect and ≤ 840 scenarios still pass.
2. **Featured image uses `cover`, not live's `fill`** (Decision 2).
   - Live stretches the 4:3 `walne` photo into a 1.516 box, a 13.6 % horizontal stretch.
   - Local crops it instead: the photo scales to 654×490.5 and 58 px are trimmed, 29 px top and bottom (11.9 %).
   - **Crop check:** in source pixels the crop is 31 px top and bottom of 525. The top strip is empty white background. The bottom strip trims the feet of the front-row chair legs. The round table, every figure and every chair stay in frame (`evidence/crop-check-walne.webp`, `evidence/after-local-listing-1440.webp`).
   - At 768 and 390 the box is 4:3, so nothing is cropped.
3. **Featured card at tablet (768–991) stays stacked**, image above panel.
   - Live keeps two columns there (320×240 image).
   - Local's global container is 600 px at ≤991, against live's 704. Two columns would leave a 299 px column and a 235 px text measure, so the tan panel would be taller than the 4:3 image, and either the frame would gap or the photo would crop to portrait.
   - Local therefore stacks at ≤991 with live's 75 % ratio (4:3), so the image is uncropped (598×447.5). Two columns resume from 992.
   - The image wrapper uses `align-self: stretch` and `width: 100%`. When the panel is taller than the 66 % box, measured at 1000–1024, the image fills the cell with `cover` instead of leaving a gap. From 1100 up the box matches live within 1 px; see the table above.
4. **The listing byline includes live's author logo.** Live's author image is byte-identical (sha1 `9220f894…`) to the existing `public/images/sbmpp-logo-cms.svg`, so that asset is used, and no file under `public/` changed. Its `alt=""` is decorative, as on live, because the author name follows it.
5. **Related description `align-self: center` not copied.**
   - Live's `.paragraph-16.margin-bottom-16` centres a description shorter than the card: walne's related card shows "100 lat tradycji…" offset 13.7 px right.
   - The rule is overridden at ≥ 1920 and ≤ 479, so it reads as an unintended combo-class side effect. Local keeps it left-aligned like the date and title.
6. **Related card is one link.** Live links only the "Przejdź" button. Local keeps the whole card as the `<Link>`, with "Przejdź" as a span and an inline SVG (no nested anchors), so the hover state goes on the card. The heading stays an `h3`; live's is an `h2`.

## Remaining drift (outside this change)

None of these are in the tasks or spec. They are listed here rather than fixed.

- **Article section `padding-top`:** local 200 px, live's title at 168 at 1440. At 390 the figures are 128 against 120.
- **Article banner:** live has a 1px black border and 24/32 px margins.
- **Article body typography:** paragraphs are 1.7em with 20 px margins locally, against live's 24 px line height in a grid with a 20 px gap.
- **Listing:**
  - Masthead: heading weight 700 against 600, subtitle 19.2 px medium-grey against 17.6 px primary, and a local double rule.
  - Featured title and description: 40 px against 30 px, and 19.2 px against 17.6 px. Local also has the tan panel and the card frame.
  - Archive rows: local keeps its row layout; live uses a 3-column card grid.
- **Global `.container`:** 600 px at ≤991 against live's 704, and 1rem padding at ≤479 against live's 0.7rem.
- **Byline date box:** local's `<p>` is block-level, so its box is wider (94.6 against 63.3). The text position is identical.
