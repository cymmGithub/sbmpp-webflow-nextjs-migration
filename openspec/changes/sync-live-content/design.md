## Context

- Source of truth is the **live DOM** at `https://www.sbmpp.lublin.pl`. The `sbmpp.lublin.pl/` mirror in the main checkout is stale (April) and is only useful for DOM structure.
- Live content found on 2026-12-01 that is missing locally:
  - `/ogloszenia/nowy-rok-2026` returns 404 on live and the listing shows only 2 posts, so it is removed locally (coordinator decision).
  - Post `/ogloszenia/walne-zgromadzenie`: rich text uses `p`, `ol > li`, `strong`, `em`, with no images in the body. Its banner is `…/6a28240443915cebd9c0e57d_walne0.jpg` on the Webflow CDN.
  - Documents: `Regulamin rozliczania kosztów gospodarki...2026.doc` (possibly supersedes local `regulaminkosztow-gosp-zasobami.doc`; verify by title), `wniosek o zabezpieczenie danych.doc`, `Wzór pełnomocnitwa i oświadczenie na Walne Zgromadzenie.odt`
- The live site lazy-loads images and animates on scroll. Force `img.loading='eager'` and wait for images before reading or capturing anything. Use 1440×900.

## Goals / Non-Goals

**Goals:** content parity across all routes, plus a written drift report.
**Non-Goals:** visual or layout parity (already done), CMS modelling (the Payload phase will replace these data files), and fixing content the live site itself gets wrong. Mirror live; list anything suspicious in the report instead.

## Decisions

1. **Rich text as typed data, not HTML.** Add a `list` block (`{ type: "list", ordered: boolean, start?: number, items: string[] }`; `start` mirrors live's `<ol start="3">`), plus a minimal inline syntax for bold and italic inside `text`/`items` (e.g. `**bold**`, `_italic_`), parsed by a small pure function (`src/lib/data/richText.ts`, returning plain segments) that `ArticleContent.tsx` maps to React elements. **No `dangerouslySetInnerHTML`.** *Alternative:* store sanitized HTML. Rejected: it adds a sanitizer dependency and an XSS surface for content that Payload's rich text will replace anyway.
2. **Document files downloaded from the live CDN, renamed to the existing kebab-case convention** (as with `regulamin-reklam.doc`). Preview images are taken from the live page's thumbnails where they exist.
3. **Superseded documents are replaced, not kept side by side,** when live shows only the new version. Each replacement is recorded in the drift report.
4. **Text diff method:** for each route, extract `innerText` of `main` from live and local (same viewport), normalise whitespace, and diff. Resolve each hunk or list it as intentionally different.

## Risks / Trade-offs

- [Conflict in `ArticleContent.tsx` with the `blog-image-quality` worker] → this change adds content-block branches and must **not** touch `<Image>` props, which the other worker owns. The coordinator merges image work first.
- [Live content changes again before cutover] → the drift report records the sync date. Re-run the diff right before cutover.
- [Old `.doc` files with Polish characters in their names] → URL-encode correctly when downloading. Verify each download is a real Office/ODF file (`file` command), not an HTML error page.

## File ownership

May edit: `src/lib/data/**`, content-block branches in `src/app/ogloszenia/[slug]/ArticleContent.tsx`, list/emphasis classes in `src/app/ogloszenia/[slug]/page.module.css`, copy in route `page.tsx`/`*Content.tsx` files, `public/documents/**`, `public/images/dokumenty/**`, new files under `public/images/ogloszenia/`. Granted by the coordinator during implementation: `generateStaticParams` in `src/app/ogloszenia/[slug]/page.tsx` and `src/app/sitemap.ts`.
Must not edit: `next.config.ts`, `<Image>` props anywhere in `src/app/ogloszenia/**`, `src/app/layout.tsx`, `src/components/ui/ContactForm.*`, `src/app/kontakt/actions.ts`, existing files in `public/images/ogloszenia/`. Report drift found in these files instead of fixing it.
