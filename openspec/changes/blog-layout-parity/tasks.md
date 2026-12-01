Owner: worker `blog` (herdr worktree, branch `change/blog-layout-parity`). See design.md for file ownership.

## 1. Baseline

- [ ] 1.1 Measure live and local `/ogloszenia`, `/ogloszenia/jubileusz` and `/ogloszenia/walne-zgromadzenie` at 1440 and 390 (images eager): computed styles and boxes of the header, column, related section, listing cards and featured card. Before-screenshots go under `openspec/changes/blog-layout-parity/evidence/`

## 2. Article page

- [ ] 2.1 Header: title, then description and date; remove author and logo (live styles)
- [ ] 2.2 Column 840 px with the title aligned to it; update content-image `sizes` hints to match
- [ ] 2.3 Related section: visually hidden heading (still accessible); cards with date, title, description, "Przejdź"

## 3. Listing page

- [ ] 3.1 Remove "Czytaj dalej" and "Starsze ogłoszenia"; author and date below the description (live styles)
- [ ] 3.2 Featured card at live's box size with `object-fit: cover`; check that the crop keeps the subject

## 4. Verify and hand back

- [ ] 4.1 Every `blog-layout` scenario at 1440 and 390, plus the `blog-image-rendering` scenarios (decoded pixels), the `text-readability` colours, and the lightbox opening at full size; after-screenshots
- [ ] 4.2 `rm -rf .next && npm run build` passes; `openspec validate blog-layout-parity --strict` passes
- [ ] 4.3 Commit on the change branch and report to the coordinator. Do not merge, push or deploy
