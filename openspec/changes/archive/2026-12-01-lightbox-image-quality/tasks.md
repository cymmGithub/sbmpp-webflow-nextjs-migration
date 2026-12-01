Owner: worker `lightbox` (herdr worktree, branch `change/lightbox-image-quality`). See design.md for file ownership.

## 1. Baseline

- [x] 1.1 `next start` on your port. For the jubileusz postcard and powojenny photo, the historia statute scan and one historia building photo: open each in the lightbox at 1440 DPR 1, 1440 DPR 2 and 390 DPR 3. Record the rendered CSS size, the decoded delivered pixels (fetch `currentSrc`) and the `q` parameter in `openspec/changes/lightbox-image-quality/measurements.md`, with screenshots under `evidence/`
- [x] 1.2 Read the real intrinsic sizes of every historia lightbox source file

## 2. Fix

- [x] 2.1 Callers pass real dimensions (the blog via `imageSize()`; historia via the stored real sizes)
- [x] 2.2 Lightbox `<Image>`: `sizes` (width descriptors), `quality={90}`, and CSS width min(intrinsic, 90vw, 90vh × aspect) with `height: auto`

## 3. Verify and hand back

- [x] 3.1 Re-measure 1.1: every scenario in the spec delta passes; record source-limited images with their upscale factor (≤ 1.25) and live's rendered size (walne: banner and featured card)
- [x] 3.2 `rm -rf .next && npm run build` passes; `openspec validate lightbox-image-quality --strict` passes
- [x] 3.3 Commit on the change branch and report to the coordinator. Do not merge, push or deploy
