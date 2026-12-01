Owner: worker `docs` (herdr worktree, branch `change/documents-mobile-compact`). See design.md for file ownership.

## 1. Baseline

- [x] 1.1 Measure `/dokumenty` at 390 (DPR 3) and 360 in grid and list views: total height, per-card height, control hit areas. Take before-screenshots at 390, 768 and 1440 into `openspec/changes/documents-mobile-compact/evidence/`

## 2. Compact rows

- [x] 2.1 Under 600 px: thumbnail-left / text-right rows; description clamped to 2–3 lines; download and preview targets at least 44×44
- [x] 2.2 Preview `<Image>` `sizes` so mobile fetches a thumbnail-sized file (check delivered pixels against box × DPR)
- [x] 2.3 List view: measure; tighten only if it's over 5,500 px

## 3. Verify and hand back

- [x] 3.1 Every spec scenario (height, overflow at 360/390, controls and hit areas, preview Modal opens, no hydration jump, 768/1440 screenshots unchanged); the `text-readability` description colour is still primary
- [x] 3.2 `rm -rf .next && npm run build` passes; `openspec validate documents-mobile-compact --strict` passes
- [x] 3.3 Commit on the change branch and report to the coordinator. Do not merge, push or deploy
