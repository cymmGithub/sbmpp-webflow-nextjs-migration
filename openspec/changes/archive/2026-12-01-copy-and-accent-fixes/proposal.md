## Why

Design items D7, D8 and D11, approved by the user:
- **D7:** the 404 page wording differs from live.
- **D8:** two accent colours fail WCAG AA. The kontakt LPEC heading is 3.08:1 on tan, and the historia "Źródło" link is 3.99:1 on its dark ground. Live has the same colours.
- **D11:** copy errors mirrored from live: run-together words from a Word paste in the walne post, the "pełnomocnitwa" typo, "Budowlano Mieszkaniowej" without its hyphen, three document descriptions cut off mid-word, a walne post date (01.01.2026) that conflicts with the 29 June 2026 assembly it announces, and statute descriptions saying "przyjęty przez Zarząd".

The audience skews older and relies on these documents, so a credible, readable text matters.

## What Changes

- **D7:** `not-found.tsx` copy as on live: "Nie znaleziono", "Strona której szukasz nie istnieje", and a link "Strona główna" (live's styling).
- **D8:** LPEC heading gold `#a77c27` → about `#7d5c1e` (≥ 4.5:1 on tan); historia "Źródło" link `#1378d1` → about `#4a9be6` (≥ 4.5:1 on `#161616`). Same hues.
- **D11, mechanical:** fix run-together words, the typo and the hyphen, wherever they appear in the data files.
- **D11, factual:** the walne date, the truncated descriptions and the statute wording change **only where a primary source settles them**: the document file itself, or live's own structured data. Otherwise they stay and are listed for the cooperative.
- A Polish correction list (`poprawki-dla-spoldzielni.md`) for the cooperative to apply in Webflow, so a future content sync doesn't reintroduce the errors.

## Capabilities

### New Capabilities
- `not-found-page`: 404 page wording matches live
- `content-accuracy`: corrections to mirrored live copy are sourced, recorded and handed to the cooperative

### Modified Capabilities
- `text-readability`: adds accent-colour contrast requirements for the kontakt LPEC heading and the historia source link
- `live-content-parity`: page copy may now differ from live where the difference is deliberate and recorded (correction lists, archived drift reports, or specs such as `contact-details`)

## Impact

- `src/app/not-found.tsx`, `src/app/not-found.module.css`
- `src/app/kontakt/page.module.css` (the LPEC colour rule only), `src/app/historia/page.module.css` (the source-link colour rule only)
- `src/lib/data/announcements.ts`, `src/lib/data/documents.ts` (text only)
