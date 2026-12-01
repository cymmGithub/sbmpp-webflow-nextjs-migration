## Why

The Webflow site kept changing after the April scrape. Live `/ogloszenia` now lists 2 posts: `walne-zgromadzenie`, which the local site is missing, and `jubileusz`. `nowy-rok-2026` has been unpublished (404 on live) but still exists locally. Live `/dokumenty` offers files the local site lacks: the 2026 cost-settlement regulation, the data-protection request form, and the Walne Zgromadzenie proxy and statement form (`.odt`). Text edits are known to have landed elsewhere too. Staging doesn't need exact parity, but domain cutover does. This work is independent of the deploy, so it runs in parallel now.

## What Changes

- Add the `walne-zgromadzenie` announcement (banner, text, ordered agenda list, bold and italic emphasis)
- Remove the `nowy-rok-2026` announcement, which live no longer serves (404), from data, static params and the sitemap
- Extend article content blocks to support ordered and unordered lists (with an optional start number) and inline bold and italic, without injecting scraped HTML
- Bring `/dokumenty` to parity with live: add the new files and preview images, and replace any superseded document versions
- Diff visible text of every route against the **live DOM** (not the stale mirror) and fix drift in data files and page copy
- Produce a drift report listing every difference found and how it was resolved

## Capabilities

### New Capabilities
- `live-content-parity`: the local site's content (posts, documents, page copy) matches the live site at the time of sync
- `article-rich-content`: article bodies can render lists and inline emphasis

### Modified Capabilities
<!-- none -->

## Impact

- `src/lib/data/announcements.ts` (interface + data), new `src/lib/data/richText.ts` (inline parser), `documents.ts`, plus other `src/lib/data/*` as drift requires
- `generateStaticParams` in `src/app/ogloszenia/[slug]/page.tsx` and `src/app/sitemap.ts` (post slugs)
- `src/app/ogloszenia/[slug]/ArticleContent.tsx` (new content-block branches only), and list/emphasis classes in `[slug]/page.module.css`
- `public/documents/**`, `public/images/dokumenty/**`, new `public/images/ogloszenia/<walne banner>`
- Copy fixes in route `page.tsx` files, except files owned by other changes (see design.md)
