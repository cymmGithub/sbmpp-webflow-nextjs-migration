## Context

Measured source assets (`public/images/ogloszenia/`):

| File | Intrinsic | Kind | Upscale allowed |
|---|---|---|---|
| `jubileusz-100.jpg` | 727×460 | stylised illustration (banner + featured card) | **yes** |
| `zyczenia-2026.jpg` | 1200×655 | greetings graphic (banner) | no; report whether it needs it |
| `lublin-lata-20.png` | 835×535 | archival postcard, credited to Zbigniew Lemiech's collection | **no** |
| `powojenny-lublin.jpg` | 1280×862 | archival photo | **no** |

The `*-cms.*` files are duplicates and stay untouched.

A coordinator-run measurement (rendered CSS size × DPR vs intrinsic, local and live) may exist at
`/tmp/claude-1000/-home-cymm-projects-sbmpp-claude/7969ccf5-f842-4412-9d1a-bd6329ef954a/scratchpad/design-audit/findings.md`. Use it if present; otherwise re-measure (task 1.1).

## Goals / Non-Goals

**Goals:** no visible upscaling blur at DPR 1, a sharp banner at DPR 2, and no double-compression artifacts.
**Non-Goals:** redesigning the blog layout (the 16:6 banner stays), touching archival pixels, changing `announcements.ts`.

## Decisions

1. **Explicit image config.** `images.formats: ['image/avif', 'image/webp']` and an explicit `images.qualities` list. Blog `<Image>`s request a quality around 85–90. Check the Next 15.5 API in `node_modules/next/dist/docs/` before writing it, rather than relying on memory.
2. **Archival images capped at intrinsic width.** Content images get `max-width` equal to their intrinsic width and are centred when the column is wider. *Alternative:* keep them at full width. Rejected because it upscales, which is the bug we're fixing.
3. **Banner upscaled offline, replaced in place.** Run a Real-ESRGAN-family model suited to illustration (e.g. `RealESRGAN_x4plus_anime_6B`) on CPU. There is no GPU, but torch CPU is installed. Use `spandrel` or an equivalent loader, from a venv in the scratchpad, **never inside the repo**. Model weights go in their own new directory, and Python runs with `-I`. Downscale the 4× output to about 2400 px wide with Lanczos, then save as a high-quality JPEG (q≈88; next/image re-encodes it anyway). Keeping the same path means `announcements.ts` and the listing page need no edits. *Alternative:* a new filename. Rejected because it would conflict with the `sync-live-content` worker, which owns `announcements.ts`.
4. **Visual gate before commit.** Produce side-by-side crops (original Lanczos 3.3× vs AI 3.3×) of the towers and the roofline. Reject the AI output if it invents text or garbles the architecture. In that case fall back to decisions 1–2 only, and report back.

## Risks / Trade-offs

- [AI upscale hallucinates detail] → the visual gate in decision 3; the original stays in git history
- [Higher quality means bigger payloads] → AVIF offsets it; record before/after transferred bytes for the banner at 1440 px DPR 1 and 2
- [Merge conflict in `ArticleContent.tsx` with the `sync-live-content` worker] → this change edits **only `<Image>` element props** there; the other worker owns content-block rendering branches

## File ownership

May edit: `next.config.ts`, `src/app/ogloszenia/page.tsx`, `src/app/ogloszenia/page.module.css`, `<Image>` props in `src/app/ogloszenia/[slug]/ArticleContent.tsx`, image classes in `src/app/ogloszenia/[slug]/page.module.css`, `public/images/ogloszenia/jubileusz-100.jpg`.
Must not edit: `src/lib/data/**`, other routes, anything in `src/components/**`.
