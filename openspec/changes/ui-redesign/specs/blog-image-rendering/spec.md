## MODIFIED Requirements

### Requirement: No upscaling at standard density
At a 1440×900 viewport with DPR 1, every image on `/ogloszenia` and `/ogloszenia/[slug]` SHALL be delivered with real pixel width ≥ min(its rendered CSS width, its source file's intrinsic width). An image whose source is narrower than its rendered width is source-limited. Its DPR-1 upscale factor (rendered width ÷ source width) SHALL NOT exceed 1.25, and the change that adds the image SHALL list it with this factor.

#### Scenario: Article page at DPR 1
- **WHEN** `/ogloszenia/jubileusz` is loaded at 1440×900, DPR 1
- **THEN** for each `<img>`, the decoded pixel width of the file at `currentSrc` (not `naturalWidth`) is ≥ min(rendered width, source width)

#### Scenario: Listing page at DPR 1
- **WHEN** `/ogloszenia` is loaded at 1440×900, DPR 1
- **THEN** for each `<img>`, the decoded pixel width of the delivered file is ≥ min(rendered width, source width)

#### Scenario: Source-limited image
- **WHEN** an image's source is narrower than its rendered width
- **THEN** its DPR-1 upscale factor is ≤ 1.25, and the change that added it lists the factor

### Requirement: Banner keeps its native aspect ratio
If an announcement has a banner, the banner SHALL render at its source's aspect ratio, uncropped, no wider than 840 CSS px, and centred. An announcement without a banner SHALL NOT leave an empty space for it.

#### Scenario: Banner layout at 1440
- **WHEN** `/ogloszenia/jubileusz` is loaded at 1440×900
- **THEN** the banner's rendered width is ≤ 840 px and its rendered width/height ratio equals the source's ratio within 1 %

#### Scenario: Announcement without a banner
- **WHEN** `/ogloszenia/walne-zgromadzenie` is loaded
- **THEN** the page has no banner image, and the 3D graphic of the meeting is not requested
