## Context

Measured source assets (`public/images/ogloszenia/`):

| File | Intrinsic | Kind | Upscale allowed |
|---|---|---|---|
| `jubileusz-100.jpg` | 727×460 | stylised illustration (banner + featured card) | **yes** |
| `zyczenia-2026.jpg` | 1200×655 | greetings graphic (banner) | no; report whether it needs it |
| `lublin-lata-20.png` | 835×535 | archival postcard, credited to Zbigniew Lemiech's collection | **no** |
| `powojenny-lublin.jpg` | 1280×862 | archival photo | **no** |

The `*-cms.*` files are duplicates and stay untouched.

Coordinator measurement (raw data in its scratchpad `design-audit/image-measure.json`; summary relayed by message, `findings.md` was never written), at 1440 px:
- live renders the article banner at its native aspect, 840×532, with no crop
- local renders it in a 16:6 cover box, 1312×492, cropping about 40 % of the height

So the local 16:6 banner is a parity regression, not a design to keep. Full before/after numbers are in `measurements.md`.

## Goals / Non-Goals

**Goals:** layout parity for blog images first (native aspect, live's widths), then no visible upscaling blur at DPR 1, a sharp banner at DPR 2, and no double-compression artifacts.
**Non-Goals:** redesigning the blog layout beyond image rendering (text column width and the header stay as they are), touching archival pixels, changing `announcements.ts`, chasing parity for the `/ogloszenia` featured card. That card will change when sync-live-content lands `walne-zgromadzenie`; it only must not upscale at DPR 1.

## Decisions

1. **Explicit image config.** `images.formats: ['image/avif', 'image/webp']` and `images.qualities: [75, 90]`. Images without a `quality` prop resolve to the listed value closest to 75, so other routes are unchanged. Every `<Image>` on the announcements pages requests `quality={90}`. Verified against the Next 15.5.12 source: the loader resolves the default, and the optimizer rejects any `q` not in the list. This release ships no bundled docs.
2. **Banner at native aspect, live width.** Drop the 16:6 `fill`/cover box. The banner renders `width: 100%; height: auto` inside a wrapper with `max-width: 52.5rem` (840 px, live's `.news-content`), centred. `sizes` follows the local box widths: `(max-width: 767px) 100vw, (max-width: 991px) 600px, 840px`.
3. **Content images at intrinsic aspect, live proportions, with credits.**
   - The hard-coded 768×500 is replaced by each file's intrinsic size, from a small map in `ArticleContent.tsx` with a fallback, plus CSS `height: auto`, which removes the squash even for unknown files.
   - Images render at 80 % of the column like live, and are capped at intrinsic width by an inline `max-width`.
   - Each image sits in a `figure` whose `figcaption` is the block's `alt`. On live both archival images carry exactly that text as a credit line: 0.8rem / 1.5rem, `--color-link`, centred.
   - *Alternative:* read the dimensions server-side in `[slug]/page.tsx`. Rejected for now because that file is outside this change's ownership and the content worker will edit it. The durable home is the data or a server-side read, which is the owner's call.
4. **Banner upscaled offline, replaced in place.**
   - Run Real-ESRGAN `RealESRGAN_x4plus_anime_6B` (suited to illustration) on CPU, via `spandrel` from a scratchpad venv, **never inside the repo**. Weights go in their own new directory, and Python runs with `-I`.
   - Downscale the 4× output with Lanczos to **1920 px** wide, which is ≥ 2× the largest rendered width. That width is the 840 px article slot, or the 843 px featured card at a 1920 viewport.
   - Save as JPEG q88 (next/image re-encodes it anyway).
   - Keeping the same path means `announcements.ts` and the listing page need no edits. *Alternative:* a new filename. Rejected because it would conflict with the `sync-live-content` worker, which owns `announcements.ts`.
5. **Visual gate before commit.** Produce side-by-side crops (plain Lanczos vs AI, at the delivered scale) of the towers, the roofline and the skyline. Reject the AI output if it invents text or garbles the architecture. In that case fall back to decisions 1–3 only, and report back.
6. **Archival images stay optimized.** Served AVIF q90 (sharp q70) keeps the postcard's grain: 98.6 % of high-frequency energy at 94 KB, against 811 KB for the original PNG. `unoptimized` is therefore not used, and the "AVIF or WebP" requirement holds without an archival exception. The evidence is in `measurements.md`.

## Risks / Trade-offs

- [AI upscale hallucinates detail] → the visual gate in decision 5; the original stays in git history
- [Higher quality and real pixels mean bigger payloads] → AVIF offsets part of it. Before/after transferred bytes for the banner at 1440 px, DPR 1 and 2, are recorded in `measurements.md`.
- [Merge conflict in `ArticleContent.tsx` with the `sync-live-content` worker] → this change edits only image rendering there: the size map, the banner `<Image>`, the image branch (figure/figcaption) and `<Image>` props. The other worker owns the text content-block branches.
- [Size map drifts from the files] → unknown files fall back to a default pre-load ratio, and `height: auto` still renders them at their true aspect

## File ownership

May edit:
- `next.config.ts`
- `src/app/ogloszenia/page.tsx` and `src/app/ogloszenia/page.module.css`
- image rendering in `src/app/ogloszenia/[slug]/ArticleContent.tsx`: the size map, the banner, the image branch including its figure wrapper, and `<Image>` props
- image classes in `src/app/ogloszenia/[slug]/page.module.css`
- `public/images/ogloszenia/jubileusz-100.jpg`

Must not edit:
- `src/lib/data/**`
- other routes
- anything in `src/components/**`
