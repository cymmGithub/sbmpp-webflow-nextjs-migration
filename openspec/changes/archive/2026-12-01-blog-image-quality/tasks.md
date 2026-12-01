Owner: worker `img` (herdr worktree, branch `change/blog-image-quality`). See design.md for file ownership.

## 1. Baseline

- [x] 1.1 Read the coordinator's measurement in `findings.md` if it exists; otherwise measure intrinsic vs rendered×DPR for every blog `<img>` at 1440×900, DPR 1 and 2 (local `next start`). Save the table to `openspec/changes/blog-image-quality/measurements.md`
- [x] 1.2 Record the banner's transferred bytes at DPR 1 and 2 (baseline)

## 2. Encoding and sizing

- [x] 2.1 Configure `images.formats` and `images.qualities` in `next.config.ts` (verify the API in the bundled Next docs first)
- [x] 2.2 Set quality 90 on blog `<Image>`s; fix `sizes` hints that under-request
- [x] 2.3 Cap archival content images at intrinsic width and their real aspect ratio (intrinsic sizes + `height: auto`, image classes)
- [x] 2.4 Render the article banner at native aspect, max 840 px, centred like live (drop the 16:6 cover box at every breakpoint)
- [x] 2.5 Wrap content images in `figure`; render the block's `alt` as a `figcaption` styled like live's credit line; 80 % column width like live
- [x] 2.6 Decide archival PNG encoding (served AVIF/WebP q90 vs `unoptimized`) with recorded evidence

## 3. Banner upscale

- [x] 3.1 Set up the upscaler outside the repo (scratchpad venv; model weights in their own new dir; `python -I`)
- [x] 3.2 Upscale `jubileusz-100.jpg` → Lanczos down to 1920 px wide (≥ 2× the largest rendered width) → JPEG q≈88
- [x] 3.3 Visual gate: side-by-side crops vs a plain Lanczos upscale, saved next to measurements.md. Stop and report if the output garbles architecture
- [x] 3.4 Replace `public/images/ogloszenia/jubileusz-100.jpg` in place

## 4. Verify and hand back

- [x] 4.1 `npm run build` passes
- [x] 4.2 Re-measure: all spec scenarios pass at DPR 1 and 2; archival files byte-identical (`git diff --stat`)
- [x] 4.3 Record after-bytes and before/after screenshots of the banner at DPR 2 in measurements.md
- [x] 4.4 Note whether `zyczenia-2026.jpg` would benefit from upscaling (do not change it)
- [x] 4.5 Commit on the change branch and report to the coordinator (summary + paths). Do not merge or push
