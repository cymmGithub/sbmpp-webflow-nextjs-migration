Owner: worker `polish` (herdr worktree, branch `change/copy-and-accent-fixes`). See design.md for file ownership.

## 1. D7 and D8

- [ ] 1.1 Read live's 404 page (computed text and link styles); update `not-found.tsx` (and its CSS if needed)
- [ ] 1.2 Adjust the LPEC and "Źródło" colours (lightness only); measure contrast against the real computed backgrounds

## 2. D11 copy

- [ ] 2.1 Run the glued-word scan over `announcements.ts` and `documents.ts`; review every hit; fix the real ones; fix "pełnomocnitwa" and the missing hyphen
- [ ] 2.2 Convert the statute and truncated-description documents to text outside the repo; correct descriptions only where the document supports it
- [ ] 2.3 Walne date: check live's JSON-LD and Webflow's sitemap for a publication date; change it only if one is found
- [ ] 2.4 Write `poprawki-dla-spoldzielni.md` (Polish): every change with old text, new text and source, then the open questions

## 3. Verify and hand back

- [ ] 3.1 Every spec scenario in a browser (404 status and copy, both contrasts, walne text, /dokumenty titles); confirm the correction list covers every text hunk in the data-file diff
- [ ] 3.2 `rm -rf .next && npm run build` passes; `openspec validate copy-and-accent-fixes --strict` passes
- [ ] 3.3 Commit on the change branch and report to the coordinator. Do not merge, push or deploy
