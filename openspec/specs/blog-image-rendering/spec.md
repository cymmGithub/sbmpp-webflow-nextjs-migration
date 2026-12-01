# blog-image-rendering Specification

## Purpose
TBD - created by archiving change blog-image-quality. Update Purpose after archive.
## Requirements
### Requirement: No upscaling at standard density
At a 1440×900 viewport with DPR 1, every image on `/ogloszenia` and `/ogloszenia/[slug]` SHALL be delivered with pixel width ≥ its rendered CSS width.

#### Scenario: Article page at DPR 1
- **WHEN** `/ogloszenia/jubileusz` is loaded at 1440×900, DPR 1
- **THEN** for each `<img>`, `currentSrc`'s decoded width (naturalWidth) ≥ rendered `getBoundingClientRect().width`

#### Scenario: Listing page at DPR 1
- **WHEN** `/ogloszenia` is loaded at 1440×900, DPR 1
- **THEN** for each `<img>`, including the featured card, `currentSrc`'s decoded width ≥ rendered width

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
Blog images SHALL be served as AVIF or WebP, at an explicitly configured quality of at least 85.

#### Scenario: Optimised image request
- **WHEN** the browser requests a blog image through `/_next/image` on page load
- **THEN** the request's `q` parameter is ≥ 85 and the response `content-type` is `image/avif` or `image/webp`

