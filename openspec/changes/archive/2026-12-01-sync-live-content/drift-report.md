# Drift report: live sbmpp.lublin.pl vs local

**Sync date:** 2026-12-01 (live DOM read the same day)
**Source of truth:** `https://www.sbmpp.lublin.pl` (live DOM, not the April mirror)

## Method

`tools/textdump.mjs` (playwright-core + system Chrome) loads each route at 1440×900. It forces `img.loading = "eager"`, scrolls the page to fire Webflow IX2 reveals, waits for images, and dumps visible text:

- local: `main.innerText`
- live: `body.innerText` with `.nav-bar` and `.footer-section` hidden (Webflow has no `<main>`)

Normalisation: NBSP becomes a space, zero-width characters (U+200B–U+200D, U+FEFF) are dropped, whitespace is collapsed and empty lines removed. The two dumps are then compared with `diff -u`.

Re-run: `node textdump.mjs <base> <outDir> <routes…>` for live and local, then `diff -u`.

Routes: `/`, `/historia`, `/schemat-organizacyjny`, `/przetargi`, `/dokumenty`, `/ogloszenia`, `/kontakt`, `/strefa-mieszkanca`, plus every post (`/ogloszenia/walne-zgromadzenie`, `/ogloszenia/jubileusz`, `/ogloszenia/nowy-rok-2026`). Nav and footer text were compared separately and match.

Resolution key:
- **Fixed**: changed in this change.
- **Intentional**: no change needed (extraction artefact, or DOM order with the same visual result).
- **Needs coordinator**: drift in a file this change doesn't own, or a design decision. The coordinator has routed all of these (see the last section).

## Differences

### `/`, `/schemat-organizacyjny`, `/strefa-mieszkanca`
No differences.

### `/historia`
| # | Local | Live | Resolution |
|---|---|---|---|
| H1 | `Tak to się zaczęło…` (U+2026) | `Tak to się zaczęło...` (three dots) | Fixed (`buildings.ts`) |
| H2 | Legend DOM order `Rok budowy`, `Dziś` | DOM order `Dziś`, `Rok budowy` | Intentional: the visual order is the same on both (`Rok budowy` left of `Dziś`), only the DOM order differs |

### `/kontakt`
| # | Difference | Resolution |
|---|---|---|
| K1 | Live has U+200D before `Piątek` and `Dni wolne` | Intentional: Webflow artefact, stripped by the normaliser |
| K2 | `WYŚLIJ WIADOMOŚĆ` missing from live text | Intentional: live uses `<input type=submit value="Wyślij Wiadomość">` (not in innerText). Same label and placeholders as local |
| K3 | Live text includes Google Maps widget strings (`Keyboard shortcuts`, `Map data ©2026…`, `Terms`, `Report a map error`) | Intentional: live embeds the map inline, local uses an `<iframe>` |

### `/przetargi`
| # | Local | Live | Resolution |
|---|---|---|---|
| P1 | Subtitle `Poniżej znajdują się aktualne postępowania przetargowe prowadzone przez Spółdzielnię… Zapoznaj się z dokumentacją i złóż swoją ofertę.` | `Poniżej znajdują się szczegółowe wymagania, terminy oraz dokumentacja niezbędna do złożenia oferty.` | Fixed (`przetargi/page.tsx`) |
| P2 | Photovoltaic tender (`Przetarg otwarty do: 26.12.2025`) shown | The CMS item is still there but hidden (`w-condition-invisible`); the empty state is shown | Fixed: `tenders = []`, no date logic |
| P3 | Empty state `Aktualnie nie ma otwartych postępowań przetargowych.` | `Obecnie nie prowadzimy żadnych otwartych postępowań przetargowych.` + `<br>` + `Zapraszamy do sprawdzenia tej sekcji wkrótce lub kontaktu z biurem spółdzielni.` | Fixed (`PrzetargiContent.tsx`, text plus one `<br />`) |

### `/dokumenty`
| # | Difference | Resolution |
|---|---|---|
| D1 | Subtitle: local `Poniżej znajdziesz regulaminy, statuty oraz inne dokumenty Spółdzielni dostępne do pobrania i podglądu.`; live `Oficjalne dokumenty, wytyczne operacyjne oraz statuty i regulaminy Spółdzielni Budowlano-Mieszkaniowej Pracowników Państwowych w Lublinie. Można je wyszukać oraz pobrać.` | Fixed (`dokumenty/page.tsx`) |
| D2 | Order: live is alphabetical. Local had `Regulamin Plan Remontów` and `Regulamin Tworzenia…` 2nd and 3rd | Fixed (`documents.ts` now follows live order) |
| D3 | All 18 existing descriptions are longer on live (see `documents.ts` diff) | Fixed (copied verbatim from the live DOM, including one NBSP) |
| D4 | Title `Regulamin wymiany i finansowania stolarki okiennej` → live `… w lokalach mieszkalnych i użytkowych` | Fixed |
| D5 | New: `Wniosek o zabezpieczenie danych z monitoringu` (`.doc` + preview) | Fixed: `documents/wniosek-o-zabezpieczenie-danych.doc`, `images/dokumenty/wniosek-o-zabezpieczenie-danych.png` |
| D6 | New: `Wzory pełnomocnitwa i oświadczenia na Walne Zgromadzenie` (`.odt` + preview) | Fixed: `documents/wzor-pelnomocnictwa-i-oswiadczenia-walne-zgromadzenie.odt` and preview `.png`. The title keeps live's typo; the local filename is spelled correctly, per the kebab-case rename convention |
| D7 | `Regulamin kosztów gosp. zasobami`: the title is unchanged, but the file is now `Regulamin rozliczania kosztów gospodarki...2026.doc` and the preview is `…-preview-v2.png`. The local `.doc` and preview match neither | Fixed: replaced with `documents/regulamin-rozliczania-kosztow-gospodarki-2026.doc` and `images/dokumenty/regulamin-rozliczania-kosztow-gospodarki-2026.png`. The old `regulaminkosztow-gosp-zasobami.doc` and its preview are deleted |
| D8 | `regulamin-monitoring.doc`: the live file was re-uploaded and the checksum differs from local | Fixed: replaced in place |
| D9 | Pre-existing broken downloads: `REGULAMIN-PLAN-REMONTOW.odt`, `REGUL-FUND-REMONT.odt` and `/documents/foto-pdf.png` are referenced but missing from `public/documents/` | Fixed: added from live (`foto-pdf.png` is the same file live serves as both preview and download) |
| D10 | Search placeholder: local `Szukaj dokumentu...`, live `Szukaj...` (not in innerText) | Fixed (`DokumentyContent.tsx`) |

After the sync, all 40 local URLs (20 downloads + 20 previews) return 200 from `next start`. `file` reports DOC/ODT/PDF/PNG for each, and every one is byte-identical (sha1) to the live file.

### `/ogloszenia`
| # | Difference | Resolution |
|---|---|---|
| O1 | Subtitle `Sprawdzaj komunikaty…` → live `Sprawdź komunikaty…` | Fixed: text-only hunk in `ogloszenia/page.tsx`; the coordinator assigned it to this change |
| O2 | Author `SBMPP` → live `Zarząd SBMPP` | Fixed (`announcements.ts`) |
| O3 | `walne-zgromadzenie` missing (live featured post) | Fixed: first in `announcements`, so it is the featured post |
| O4 | `nowy-rok-2026` listed locally. Live lists only walne and jubileusz, and `/ogloszenia/nowy-rok-2026` returns **404** | Fixed: the coordinator decided to remove it. Data entry, static param, sitemap entry and `relatedSlugs` reference are gone, so local now 404s like live |
| O5 | Listing layout: local-only labels `CZYTAJ DALEJ` and `STARSZE OGŁOSZENIA`. Local puts author and date *above* the title (uppercased by CSS); live puts them *below* the description | Needs coordinator: listing layout, a design decision |

### `/ogloszenia/jubileusz`
| # | Difference | Resolution |
|---|---|---|
| J1 | Header: local shows the author (`SBMPP`) and logo under the title. Live shows the description (`100 lat tradycji…`) and the date, with no author | Needs coordinator: article header in `ArticleContent.tsx`, outside the content-block branches |
| J2 | Live shows visible captions (`Pocztówka z kolekcji Zbigniewa Lemiecha`, `Archiwalne zdjęcia powojennego Lublina. Źródło Fotopolska.eu`). Local uses them as `alt` only | Needs coordinator: image branch, now owned by the img worker |
| J3 | `Było to odzwierciedlenie stylu…` → live `odzwierciedleniem` | Fixed (`announcements.ts`) |
| J4 | Related: local shows `Pozostałe ogłoszenia` and a `nowy-rok-2026` card. Live has the heading in the DOM but `display:none`, and its card is `walne-zgromadzenie` | `relatedSlugs`: Fixed (jubileusz → walne, walne → jubileusz). Heading visibility: Needs coordinator |
| J5 | Related card content: live has date, title, description and `Przejdź`; local has title and date | Needs coordinator: `ArticleContent.tsx` related section |

### `/ogloszenia/walne-zgromadzenie`
| # | Difference | Resolution |
|---|---|---|
| W1 | Missing locally (404) | Fixed: banner `public/images/ogloszenia/walne-zgromadzenie.jpg` (live original, 700×525). Body generated from the live rich text: `<strong>` → `**`, `<em>` → `_`, `<br>` → `\n`, NBSP and U+200D kept. After the sync the body text matches live line for line |
| W2 | Header and related section: same as J1, J4 (heading) and J5 | Needs coordinator |

### `/ogloszenia/nowy-rok-2026`
| # | Difference | Resolution |
|---|---|---|
| N1 | Live returns 404. Locally it renders | Fixed: removed (see O4); local returns 404 |
| N2 | 404 page copy: local `Strona nie została znaleziona` / `Powrót do strony głównej`; live `Nie znaleziono` / `Strona której szukasz nie istnieje` / `STRONA GŁÓWNA` | Needs coordinator: `src/app/not-found.tsx` is outside this change's ownership |

## Live content that looks wrong (mirrored as is)

- **Walne post date** `01.01.2026`, on both the listing and the post, for a notice about a 29 June 2026 assembly. Its CMS item IDs date from about 2026-06-09.
- **Walne body**: Word-paste artefacts with missing spaces: `§ 55ust. 1`, `nadzień`, `sprawozdaniaZarządu`, `zatwierdzeniasprawozdania`, `sprawozdaniaRady`, `absolutoriumczłonkom`, `RegulaminieRady`, `89ustawy`, `będąprzedmiotem`, `ul.Granicznej`, `WalnegoZgromadzenia`, `ztymi`, `2025r.`
- **Walne agenda numbering**: `<ol>` covers items 1–2, sub-points a)–b) are plain paragraphs, `<ol start="3">` covers 3–12, a)–g) are paragraphs, and 13–17 are plain paragraphs with typed numbers. This is mirrored as is, which needs an optional `start` on the list block.
- **`pełnomocnitwa`** (sic) in the document title and filename.
- **Descriptions cut mid-word in the CMS**: monitoring (`…a także możliw`), photovoltaics (`…części wspólnych nieruchomo`), tenders regulation (`…Budowlano-Mieszkaniow...`).
- **Advertising regulation description**: `Budowlano Mieszkaniowej` without a hyphen.
- **Statute descriptions** say `przyjęty przez Zarząd SBMPP`. Statutes are normally adopted by the Walne Zgromadzenie.
- **Live `/ogloszenia` JSON-LD** still lists `nowy-rok-2026`, which returns 404 on live.

## Final diff (after the sync)

The diff was re-run on 2026-12-01 against a fresh `next build`. Every remaining hunk is listed here:

| Route | Remaining hunk | Entry |
|---|---|---|
| `/historia` | Legend DOM order | H2 (intentional) |
| `/kontakt` | Submit label; Google Maps strings | K2, K3 (intentional) |
| `/ogloszenia` | Meta placement and labels | O5 (needs coordinator) |
| `/ogloszenia/jubileusz` | Header, captions, related section | J1, J2, J4, J5 (needs coordinator) |
| `/ogloszenia/walne-zgromadzenie` | Header, related section | W2 (needs coordinator) |
| `/ogloszenia/nowy-rok-2026` | 404 page copy | N2 (needs coordinator) |

`/`, `/schemat-organizacyjny`, `/strefa-mieszkanca`, `/przetargi` and `/dokumenty` have no remaining differences.

## Needs coordinator

Decisions already made by the coordinator:
- Remove `nowy-rok-2026`.
- Add an optional `start` to the list block.
- Grant this change `generateStaticParams` in `[slug]/page.tsx` (now derived from `announcements`) and `sitemap.ts`.
- Assign the `Sprawdź` fix in `ogloszenia/page.tsx` to this change.
- Set `tenders = []`.

Still open, not fixed here:

1. **Blog structure** (going to the user as a design decision; not fixed here):
   - J1/W2: the article header shows the description and date, with no author or logo.
   - J4/W2: "Pozostałe ogłoszenia" is `display:none` on live.
   - J5/W2: live's related card has date, title, description and `Przejdź`.
   - O5: listing labels and meta placement.
2. **J2:** image captions belong to the img worker.
3. **N2:** 404 page copy in `src/app/not-found.tsx`.
4. **Out of scope per coordinator** (not surfaced by a text diff, listed for completeness): article paragraph colour (`#6f6c67` locally vs `#302f2d` live). New list items use the local paragraph colour to stay consistent. Also `/dokumenty` description contrast.
5. **Orphaned files, kept on purpose:**
   - `public/documents/{SIWZ-fotowoltaika.pdf,wzor-oferty-1.pdf,wzor_umowy.pdf}` and `public/images/{swiz-fotowoltaika,wzor-oferty,wzor-umowy}-preview.png`: no longer referenced after `tenders = []`.
   - `public/images/ogloszenia/zyczenia-2026.jpg`: no longer referenced after `nowy-rok-2026` was removed.
6. **Build environment (pre-existing, also in the baseline build):** `next build` in this nested worktree warns about multiple lockfiles and skips ESLint ("Plugin @next/next was conflicted", caused by the parent checkout's `.eslintrc.json`). Changed files were linted separately with the worktree config only and are clean.
