# blog-image-rendering Specification

## Purpose
TBD - created by archiving change blog-image-quality. Update Purpose after archive.
## Requirements
### Requirement: No upscaling at standard density
At a 1440×900 viewport with DPR 1, every image on `/ogloszenia` and `/ogloszenia/[slug]` SHALL be delivered with real pixel width ≥ min(its rendered CSS width, its source file's intrinsic width). An image whose source is narrower than its rendered width is source-limited. Each source-limited image SHALL be listed in the change's `measurements.md` with its upscale factor and, for reference, the size live renders it at. Its DPR-1 upscale factor (rendered width ÷ source width) SHALL NOT exceed 1.25.

#### Scenario: Article page at DPR 1
- **WHEN** `/ogloszenia/jubileusz` is loaded at 1440×900, DPR 1
- **THEN** for each `<img>`, the decoded pixel width of the file at `currentSrc` (not `naturalWidth`) is ≥ min(rendered width, source width)

#### Scenario: Listing page at DPR 1
- **WHEN** `/ogloszenia` is loaded at 1440×900, DPR 1
- **THEN** for each `<img>`, including the featured card, the decoded pixel width of the delivered file is ≥ min(rendered width, source width)

#### Scenario: Source-limited image
- **WHEN** an image's source is narrower than its rendered width (as of the `blog-layout-parity` change: `walne-zgromadzenie.jpg`, 700 px, in the 840 px article banner only; the featured card box is about 648 px, so it is no longer source-limited there)
- **THEN** it is listed in `measurements.md` with its upscale factor and live's rendered size for the same image, and its DPR-1 upscale factor is ≤ 1.25

### Requirement: Banner keeps its native aspect ratio
The article banner SHALL render at its source's aspect ratio, uncropped, no wider than 840 CSS px, and centred, matching the live site.

#### Scenario: Banner layout at 1440
- **WHEN** `/ogloszenia/jubileusz` is loaded at 1440×900
- **THEN** the banner's rendered width is ≤ 840 px and its rendered width/height ratio equals the source's ratio within 1 %

### Requirement: Banner is sharp on retina
The jubileusz banner source SHALL be at least twice its largest rendered CSS width, so the banner is not upscaled at DPR 2.

#### Scenario: Banner at DPR 2
- **WHEN** `/ogloszenia/jubileusz` is loaded at 1440×900, DPR 2
- **THEN** the banner's naturalWidth ≥ 2 × its rendered CSS width

### Requirement: Content images keep their aspect ratio and credit
Article content images SHALL render at their intrinsic aspect ratio, and an image block with an `alt` SHALL show that text as a `figcaption` directly below the image.

#### Scenario: No squash
- **WHEN** `/ogloszenia/jubileusz` is loaded
- **THEN** each content image's rendered width/height ratio equals its source's ratio within 1 %

#### Scenario: Credit caption
- **WHEN** `/ogloszenia/jubileusz` is loaded
- **THEN** the postcard is followed by the caption "Pocztówka z kolekcji Zbigniewa Lemiecha" inside the same `figure`

### Requirement: Archival images are never altered or stretched
`lublin-lata-20.png` and `powojenny-lublin.jpg` SHALL remain byte-identical to the committed originals, and SHALL NOT render wider than their intrinsic width.

#### Scenario: Archival files unchanged
- **WHEN** the change is complete
- **THEN** `git diff --stat` shows no change to either archival file

#### Scenario: Wide viewport
- **WHEN** the article column is wider than an archival image's intrinsic width
- **THEN** the image renders at its intrinsic width or smaller

### Requirement: No double compression
Blog images SHALL be served as AVIF or WebP, at an explicitly configured quality of at least 85, both on the page and in the lightbox.

#### Scenario: Optimised image request
- **WHEN** the browser requests a blog image through `/_next/image` on page load
- **THEN** the request's `q` parameter is ≥ 85 and the response `content-type` is `image/avif` or `image/webp`

#### Scenario: Lightbox request
- **WHEN** a visitor opens a blog image in the lightbox
- **THEN** the lightbox image request's `q` parameter is ≥ 85 and the response is AVIF or WebP

### Requirement: Lightbox shows images at full usable size
The lightbox SHALL render each image at its true aspect ratio, at a CSS width of min(intrinsic width, 90vw, 90vh × aspect), regardless of device pixel ratio.

#### Scenario: Retina display
- **WHEN** the postcard (835×535) is opened in the lightbox at 1440×900, DPR 2
- **THEN** its rendered CSS width is 835 px (not about 418), and its aspect ratio matches the source within 1 %

#### Scenario: Phone
- **WHEN** any blog or historia image is opened at 390×844, DPR 3
- **THEN** it renders at min(intrinsic width, 351 px), with no horizontal overflow

#### Scenario: Historia statute scan
- **WHEN** the 1925 statute is opened in the historia lightbox at 1440×900, DPR 2
- **THEN** the raw scan renders at min(intrinsic width, 90vw, 90vh × aspect), at its true aspect, with q ≥ 85

