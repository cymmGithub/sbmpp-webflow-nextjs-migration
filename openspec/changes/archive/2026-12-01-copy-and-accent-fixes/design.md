## Context

- 404 copy (sync drift item N2). Local: "Strona nie została znaleziona" / "Powrót do strony głównej". Live: "Nie znaleziono" / "Strona której szukasz nie istnieje" / "STRONA GŁÓWNA".
- Accent colours: `kontakt/page.module.css:96` uses `#a77c27` (3.08:1 on `#ebe9d2`); `historia/page.module.css:236` uses `#1378d1` (3.99:1 on `#161616`). Computed candidates: `#7d5c1e` gives 5.0:1 and `#4a9be6` gives 6.14:1.
- Copy errors, from the archived `sync-live-content` drift report (the "live content that looks wrong" list):
  - Run-together words in the walne post, e.g. "nadzień", "sprawozdaniaZarządu", "zatwierdzeniasprawozdania", "absolutoriumczłonkom", "RegulaminieRady", "będąprzedmiotem", "WalnegoZgromadzenia", "ztymi", "ul.Granicznej", "55ust.", "89ustawy".
  - "pełnomocnitwa" in `documents.ts:167` and possibly elsewhere.
  - "Budowlano Mieszkaniowej" without its hyphen.
  - Three document descriptions cut off mid-word.
  - The walne post dated 01.01.2026.
  - Four statute descriptions saying "przyjęty przez Zarząd SBMPP" (`documents.ts:112–136`).

## Goals / Non-Goals

**Goals:** D7, D8 and D11 as listed; every change to mirrored live copy recorded; nothing invented.
**Non-Goals:**
- Restructuring the walne agenda numbering (a separate candidate)
- The listing/article layout, owned by `blog-layout-parity`
- Other colours
- New content

## Decisions

1. **Mechanical vs factual.** Unambiguous mechanical errors (glued words, misspellings, the missing hyphen) are fixed directly. For glued words, scan systematically (a lowercase letter followed by an uppercase letter inside a word, a missing space after `.`/`,` before a letter or digit, a missing space between a number and a word) and check each hit by eye, so a legitimate token isn't split. Factual items change only with a primary source:
   - **Statute wording:** open each statute file (`public/documents/Statut_ob_*.doc`, `statut-Tekst-jednolity-2018-bez-koloru.pdf`) and read who adopted it, e.g. "uchwalony przez Walne Zgromadzenie w dniu …", or a consolidated text adopted by the Zarząd or Rada Nadzorcza. Write the description to match the document. If the document doesn't say, leave it.
   - **Truncated descriptions:** complete them only from the document's own content (its title or opening). Otherwise end them at the last complete word, with no ellipsis-fabricated meaning.
   - **Walne date:** use the real publication date only if a primary source gives one (live's JSON-LD `datePublished`, Webflow's sitemap `lastmod`, or the notice itself). Otherwise leave it and flag it.
2. **Colours:** start from the computed candidates; keep the hue and adjust lightness only. Verify the contrast against the real computed background.
3. **404 page:** match live's text and the link's visual weight (uppercase via CSS if live does that). Keep the existing layout; the copy is the parity gap.
4. **Correction list:** write `openspec/changes/copy-and-accent-fixes/poprawki-dla-spoldzielni.md` in Polish. For each change: page or document, the wrong text, the corrected text, and the source. A second section lists the unresolved items with a question for the cooperative. Every deliberate difference from live also satisfies the archived `live-content-parity` requirement that remaining differences are recorded with a reason.

## Risks / Trade-offs

- [Splitting a glued token that was actually correct] → manual review of every scan hit; list them all in the correction list.
- [Reading legacy `.doc` files] → use a converter that works offline (`antiword`, `catdoc`, or `soffice --headless --convert-to txt`) on a copy outside the repo. Don't modify the files in `public/documents`.

## File ownership

May edit: `src/app/not-found.tsx`, `src/app/not-found.module.css`, the LPEC colour rule in `src/app/kontakt/page.module.css`, the source-link colour rule in `src/app/historia/page.module.css`, and text in `src/lib/data/announcements.ts` and `src/lib/data/documents.ts`.
Must not edit: `src/app/ogloszenia/**` (worker `blog`), `src/app/dokumenty/**` (worker `docs`), `src/components/**`, `public/**`, `next.config.ts`, `package.json`, and other rules in the two page CSS files.
