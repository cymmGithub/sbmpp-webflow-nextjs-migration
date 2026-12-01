Owner: worker `content` (herdr worktree, branch `change/sync-live-content`). See design.md for file ownership.

## 1. Inventory

- [ ] 1.1 Build a text-diff script (outside `src/`, e.g. in the scratchpad) that extracts normalised `main` innerText per route from live and local at 1440×900 with images eager-loaded
- [ ] 1.2 Run it for all routes plus each live post; start `drift-report.md` with every difference found, and the sync date

## 2. Rich article content

- [ ] 2.1 Add the `list` block type and the inline bold/italic parser (a pure function) to the announcements model and `ArticleContent.tsx`, without touching `<Image>` props
- [ ] 2.2 Add list/emphasis styles matching live typography
- [ ] 2.3 Verify that markup-like text renders literally

## 3. Content sync

- [ ] 3.1 Add the `walne-zgromadzenie` post (download its banner to a new file under `public/images/ogloszenia/`); match live listing order
- [ ] 3.2 Download the new and updated documents from live, verify each with `file`, add previews, and update `documents.ts` (replace superseded versions)
- [ ] 3.3 Fix copy drift in data files and pages within ownership. List drift in files owned by others in the report under "Needs coordinator"

## 4. Verify and hand back

- [ ] 4.1 Re-run the text diff: every remaining difference has a reason in `drift-report.md`
- [ ] 4.2 `npm run build` passes; `/ogloszenia/walne-zgromadzenie` is statically generated; the sitemap includes it
- [ ] 4.3 Commit on the change branch and report to the coordinator (summary + drift-report path). Do not merge or push
