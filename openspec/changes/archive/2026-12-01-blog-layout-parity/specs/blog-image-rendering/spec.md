## MODIFIED Requirements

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
