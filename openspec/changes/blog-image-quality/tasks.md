Owner: worker `img` (herdr worktree, branch `change/blog-image-quality`). See design.md for file ownership.

## 1. Baseline

- [ ] 1.1 Read the coordinator's measurement in `findings.md` if it exists; otherwise measure intrinsic vs rendered×DPR for every blog `<img>` at 1440×900, DPR 1 and 2 (local `next start`). Save the table to `openspec/changes/blog-image-quality/measurements.md`
- [ ] 1.2 Record the banner's transferred bytes at DPR 1 and 2 (baseline)

## 2. Encoding and sizing

- [ ] 2.1 Configure `images.formats` and `images.qualities` in `next.config.ts` (verify the API in the bundled Next docs first)
- [ ] 2.2 Set quality ≥ 85 on blog `<Image>`s; fix `sizes` hints that under-request
- [ ] 2.3 Cap archival content images at intrinsic width (CSS only, image classes)

## 3. Banner upscale

- [ ] 3.1 Set up the upscaler outside the repo (scratchpad venv; model weights in their own new dir; `python -I`)
- [ ] 3.2 Upscale `jubileusz-100.jpg` → Lanczos down to ~2400 px wide → JPEG q≈88
- [ ] 3.3 Visual gate: side-by-side crops vs a plain Lanczos upscale, saved next to measurements.md. Stop and report if the output garbles architecture
- [ ] 3.4 Replace `public/images/ogloszenia/jubileusz-100.jpg` in place

## 4. Verify and hand back

- [ ] 4.1 `npm run build` passes
- [ ] 4.2 Re-measure: all spec scenarios pass at DPR 1 and 2; archival files byte-identical (`git diff --stat`)
- [ ] 4.3 Record after-bytes and before/after screenshots of the banner at DPR 2 in measurements.md
- [ ] 4.4 Note whether `zyczenia-2026.jpg` would benefit from upscaling (do not change it)
- [ ] 4.5 Commit on the change branch and report to the coordinator (summary + paths). Do not merge or push
