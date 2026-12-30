## Context

This repository serves sbmpp.lublin.pl since 2026-12-29. The page is static: Next.js 15.5 App Router, React 18.3, TypeScript, CSS Modules, no test framework. The content lives in `src/lib/data/*.ts`.

The user approved the look and the behavior of the new design on 2026-12-30. The approved design is a set of working HTML pages:

- `/home/cymm/mocks/sbmpp-claude/ui-v2/` on this laptop, served at `http://127.0.0.1:3900/sbmpp-claude/ui-v2/`. The overview page there explains each of the 21 changes and shows the old page next to the new one.
- `mock/` in this change holds a copy of the sources: `build.py` (all texts and the HTML structure), `mock.css`, `mock.js`, `mapa.json` (map data) and `domy.json` (photo sizes).
- `tools/` in this change holds the scripts that made the pictures, the film and the maps, and the scripts that tested the mock.

| Mock page | Route |
|---|---|
| `home.html` | `/` |
| `kontakt.html` | `/kontakt` |
| `dokumenty.html` | `/dokumenty` |
| `historia.html` | `/historia` |
| `ogloszenia.html` | `/ogloszenia` |
| `ogloszenie-walne.html` | `/ogloszenia/walne-zgromadzenie` |
| `przetargi.html` | `/przetargi` |
| `rada-i-zarzad.html` | `/schemat-organizacyjny` |
| `strefa.html` | `/strefa-mieszkanca` |

Two pages have no mock: `/ogloszenia/jubileusz` and the 404 page. Decision 2 says what they look like.

The coordinator tested the mock on 2026-12-30 in Chrome (273 checks), and later on the same day looked at six views in Firefox 157 and in WebKit 27.2, the engine of Safari. The film, the drawings, the painting and the maps work in all three. Nobody tested a real iPhone.

## Goals / Non-Goals

**Goals:**
- Build the 21 approved changes and keep the look of the mock at 390, 768 and 1440 px.
- Keep every word of the cooperative's texts, apart from corrections that are listed for the cooperative.
- Keep every page address and every file address.
- Hand back a branch that the coordinator can release without further work.

**Non-Goals:**
- A CMS, new announcements, new photos, or the text of the data protection clause.
- Changes to the sending of e-mails, to the bot protection or to the hosting.
- A new wording of the cooperative's texts.
- Next.js 16, React 19 or any other upgrade.

## Decisions

### 1. The specification wins over the mock

If sources differ, the order is: specifications of this change, this design, the mock. The old rule "the live Webflow DOM is the source of truth" ends, and `openspec/config.yaml` no longer has it.

### 2. Deliberate differences from the mock

The mock has mistakes and placeholders. Do not copy these parts:

| Mock | Site | Reason |
|---|---|---|
| In office hours the emergency box shows only the office number and says "Teraz odbiera biuro" | Both emergency numbers always, texts from `office-status` | The cooperative did not say that the office takes emergency reports |
| The meeting article lacks the paragraph about the forms ("W sekcji Dokumenty pod hasłem Wzory…"), the word "Uwaga", and the end of item 12 g) | All words of the notice stay | It is a legal notice, and the user was told that its words do not change |
| The texts about Solna 5, Chopina 8, Narutowicza 38-42 and Narutowicza 33 are shortened, and the second sentence below the map heading is missing | Full texts from `buildings.ts` | The user did not get a list of these cuts |
| Dashed box "Miejsce na klauzulę RODO" | No box | A placeholder does not belong on a live site |
| The badge "Jubileusz 100-lecia" and the jubilee rows lead to the listing or to `#` | `/ogloszenia/jubileusz` | The mock had no such page |
| The jubilee row uses the last frame of the film | `public/images/ogloszenia/jubileusz-100.jpg` | The same drawing exists in 1920×1215 px |
| `?czas=` changes the time | Not built | Only the mock needed it |
| Old browsers show a gold rectangle, because they read the drawing as a full mask | The plain photo (decision 4) | Older phones are likely among the residents |
| The article ends without a link to other announcements | Rows "Pozostałe ogłoszenia" | The page has this today, and nobody asked to remove it |
| `/przetargi` shows only the state without a tender | The page can also show tenders from `tenders.ts` | The code can do it today |

`/ogloszenia/jubileusz` gets the header, the text style and the rows of the meeting article, and keeps its banner, its two archive pictures, their captions and the lightbox. The 404 page keeps its words and gets the new header, bar and footer.

### 3. React components, not one script

`mock.js` runs once after the page loads, so it does not run after a client-side page change. Port each behavior into a small client component, and keep the pages as server components. The table suggests the parts. If another split makes the code simpler, use it.

| Part | Replaces in the mock |
|---|---|
| `src/lib/officeStatus.ts` | `biuro`, `odswiez`, `swieto`, `wielkanoc` |
| `src/components/ui/useNow.ts` | the 30-second timer |
| `src/components/ui/OfficeStatus.tsx`, `EmergencyNumbers.tsx`, `OpeningHours.tsx` | `[data-biuro]`, `[data-awaria]`, `.godziny` |
| `src/lib/paint.ts`, `src/components/ui/PaintedImage.tsx` | `maluj`, `rys()` |
| `src/components/ui/HeroFilm.tsx` | `.film`, replaces `VideoBackground` |
| `src/components/layout/*` | strip, header, menu, bar, sheets, footer |
| `src/app/HundredYears.tsx` | `.tasma`, `.lata` |
| `src/app/historia/BuildingsMap.tsx` | `.zasoby` |
| `src/components/ui/DocumentList.tsx` | `doc()`, `docs()`, used by two pages |
| `src/components/ui/AnnouncementRows.tsx`, `EventStamp.tsx` | `.wiersze`, `.stempel` |

Write names in the code in English, as the repository does. Interface texts stay Polish. Styles go into CSS Modules, and colors and fonts go through the tokens in `globals.css`. The mock took its colors from these tokens. Add the four that are missing: gold `#dcc7a0`, brass `#7b6e4c`, near-black `#161616` and red `#8b1212`.

Traps in React 18:
- `inert` is not a known property. Set the attribute through a ref.
- React does not write `muted` into the server HTML of a video, so call `play()` in an effect after you set `video.muted = true`.
- If an effect changes `className` and React renders again, React overwrites it. Keep the state of the painting in `data-` attributes that only the effect writes.
- Effects run twice in development. The painter must stop and remove its canvas in the cleanup.

### 4. The plain photo is the default, and CSS decides

The drawing effect needs `mask-mode: luminance` (Chrome 120, Firefox 53, Safari 15.4) and the media feature `scripting` (Chrome 120, Firefox 113, Safari 17). Everything that hides a photo stands inside these conditions, so an older browser, a visitor without JavaScript and a visitor with reduced motion get the photo at once:

```css
.drawing { display: none; }

@media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
  @supports (mask-mode: luminance) {
    .drawing { display: block; mask-mode: luminance; }
    .photo { opacity: 0; animation: show 0.4s 6s forwards; }
    .frame[data-paint] .photo { animation: none; }
    .frame[data-paint="done"] .photo, .frame[data-paint="sepia"] .photo { opacity: 1; }
  }
}
```

The animation is the safety net: if the script files do not arrive, the photo appears after 6 seconds. When the component starts, it sets `data-paint` and takes over. The component must ask for the same conditions with `matchMedia` and `CSS.supports` before it paints.

A script that adds a class to `<html>`, as the mock does, is the alternative. It needs an inline script and `suppressHydrationWarning`, and it does not cover old browsers.

### 5. The painter is a port, not a rewrite

Move `maluj` to `src/lib/paint.ts` with its numbers: noise field with 128 columns, sepia wash first, then color, 1.2 to 2.2 seconds. The mock reached 60 frames per second on this laptop, and 50 ms at the 95th percentile with a processor slowed down 4 times. The options `root: document` of the observers were only for the comparison page, so leave them out.

### 6. Photos go through `next/image`, drawings do not

- Photos: copy the 21 files `assets/domy/<id>.webp` (without `-rys`) to `public/images/domy/`. They have the same framing as the drawings. `next/image` turns them into AVIF, WebP or JPEG for each browser. Set `sizes` to `(min-width: 1000px) 640px, (min-width: 600px) 92vw, 240px`, so that a phone gets at most 750 px. The mock had no value for tablets, but `next/image` offers smaller files than the mock did, so without it a tablet gets a blurred photo.
- Drawings: copy `<id>-rys.avif` and `<id>-rys-m.avif` (below 1000 px) to the same folder and use them as CSS masks. Browsers that can use them can also read AVIF.
- Lightbox: use the larger of the two files that exist for a house. Ten originals in `public/images/historia/` are larger than the new files, for example Narutowicza 33 with 2876 px.
- Limit: Vercel's free plan allows 5,000 image conversions a month and keeps a converted local image for up to 31 days. This design needs a few hundred. Do not add widths or qualities.

### 7. Maps are drawn once and loaded as files

The map makes up 217 of the 241 KB of the mock page for Historia. In Next.js inline SVG stands in the page twice, in the HTML and in the data for the client, and the links in the footer load it in advance. So split each map:

- The heavy layers (streets, buildings, green areas) become SVG files in `public/images/mapa/`. Write a script `tools/map-build.py` that makes them from `mock/mapa.json` with the code of `mapa()` in `mock/build.py`. Give the root element a width and a height, because Firefox needs them to draw an SVG file on a canvas.
- The houses and the names of the streets (12 KB) stay inline, because visitors select houses and because a separate SVG file cannot use the fonts of the page. The script writes their shapes to `src/lib/data/map.ts`.
- The office map has two files: lines only, and lines with colors. The painter then treats it like a house: lines first, colors after.

Look at the lines in WebKit with DPR 3. If they are blurred there, use inline SVG and set `prefetch={false}` on the links to that page.

### 8. Time comes from Warsaw, and the server HTML has no state

`officeStatus.ts` has pure functions that take a `Date`. Read the parts of the date with `Intl.DateTimeFormat` and `timeZone: "Europe/Warsaw"`, not with a parsed `toLocaleString`. `useNow()` returns `null` on the server and in the first client render, and a `Date` after that, so the first render always shows the official hours. The opening hours move into `contact.ts` as numbers, and the table and the logic read the same data. The stamp for past events can be in the server HTML when the event is past at build time, because a past event stays past.

The holidays are 1 and 6 January, Easter Monday, 1 and 3 May, Corpus Christi, 15 August, 1 and 11 November, 24, 25 and 26 December.

Test this logic with the test runner of Node, because a wrong text can send a person to a phone that nobody answers. Add the script `"test": "node --test \"src/**/*.test.mjs\""` and one file `src/lib/officeStatus.test.mjs`. Node 24 reads TypeScript without a build. Use an `.mjs` file, because TypeScript rejects imports that end with `.ts`.

### 9. Data

- `announcements.ts`: an optional `event` with the start (`2026-06-29T16:30:00+02:00`), the place and the street, optional `facts` for the box, and an optional `bannerImage`. A list item can be a string or an object with `text` and `items`.
- `documents.ts`: `title` stays the official title. Add `shortTitle`, `note`, `group`, `pages`, `pdfUrl`, and `original` with the format for the three forms.
- `buildings.ts`: add `id`, the sentence for the strip, the focus point and the aspect ratio of the frame. The captions and quotes do not change, apart from "z powody braku" → "z powodu braku" and "z 25. mieszkaniami" → "z 25 mieszkaniami".
- `contact.ts`: hours as numbers, departments, and emergency numbers by what broke.

Small typographic rules (a hard space after one-letter words, inside phone numbers and between a street and its number) come from `nb()` in `build.py`. Write one short helper for texts from the data files.

### 10. The form keeps its server action

`nazwa` replaces `imie` and `nazwisko` in the form, in the action and in the e-mail text ("Imię i nazwisko: …"). The limits, the hidden field `strona`, `checkBotId()`, the sender, the recipient and the rules for logs do not change. The browser checks the fields first, and the action checks them again. The component `Toast` has no other user after this change, so remove it.

### 11. The film

The files are `film.av1.mp4`, `film.mp4` (1920×504) and `film-telefon.av1.mp4`, `film-telefon.mp4` (960×566), plus the first and the last frame of each as WebP. Put them in `public/film/`. Give each `<source>` a `media` condition with the width and `(prefers-reduced-motion: no-preference)`, so that a visitor with reduced motion loads no film. The first frame is the background of the frame, so nothing is empty while the film loads. The browser finds a CSS background late, so the page also preloads this picture with high priority and with the `media` condition that fits the device. Some older browsers may ignore `media` on a film source. They take the first file, which is the phone film, and that is acceptable.

### 12. Files that go in and files that go out

| From `assets/` of the mock | To |
|---|---|
| `film*.mp4`, `film*-start.webp`, `film*-koniec.webp` | `public/film/` |
| `brzeg-szeroki.webp`, `brzeg-telefon.webp`, `farba-1.webp` to `farba-3.webp`, `stempel.webp` | `public/images/farba/` |
| `domy/<id>.webp`, `domy/<id>-rys.avif`, `domy/<id>-rys-m.avif` | `public/images/domy/` |
| `ryc-cala.webp`, `ryc-lewa.webp`, `ryc-prawa.webp`, `kompas.webp` | `public/images/historia/` |
| 19 files `dok/*.pdf` (all except the statute of 2018, which exists) | `public/documents/` |

The logo, the badge, the framed statute and the previews of the documents are already in `public/`. Do not copy them again.

Remove code that nothing uses after this change: `VideoBackground`, `Toast`, `Modal`, the font Merriweather and its token, the rule for `data-hide-footer`, and old styles. Remove the old film and its poster from `public/videos`, because the new files replace them. Keep all photos and all documents. If no page uses a file any more, list it in your report.

### 13. Checks

- Playwright without a new dependency: `/home/cymm/.bun/install/cache/playwright-core@1.64.1@@@1` matches the browsers in `~/.cache/ms-playwright` (Firefox 1555, WebKit 2370). For Chrome use `/usr/bin/google-chrome`.
- Port `tools/test.js` and `tools/waga.js` to the real site and keep them in `tools/`. Set the time with `page.clock`, not with a parameter in the address.
- To simulate an old browser, rewrite `mask-mode:luminance` in the CSS answer and make `CSS.supports` return `false` for it.
- To test the form without a real message, start `next dev` with a made-up `RESEND_API_KEY` and with `RESEND_BASE_URL` set to a small local server. The library `resend` reads this variable, and `checkBotId()` lets requests pass in development. Never send the form on sbmpp.lublin.pl, because each message arrives in the inbox of the cooperative.
- Compare your pages with the mock side by side at 390, 768 and 1440 px and look at the pictures yourself. A passed script does not show a wrong picture.

## Risks / Trade-offs

- [Nobody tested a real iPhone] → The mock works in WebKit 27.2. The coordinator asks the user to look at the page on a phone after the release, and the old version can come back in a minute.
- [The office closes on a day that is not a public holiday, and the page says "Czynne"] → The page has the same limit today with its fixed hours. The coordinator tells the user.
- [PDF files that a program made look different from the Word files] → The coordinator compared all words of the 18 files on 2026-12-30 and found no missing word. The original files stay in place. The cooperative still has to look at the layout.
- [10 of 21 house photos are only 553 to 579 px wide, and a program sharpened them] → The files are easy to replace, one file for each house. The coordinator asks for the originals.
- [Historia is heavier than before: about 2.5 MB instead of 2.3 MB on a phone after a full scroll] → The first screen is lighter, and drawings load only near the screen. The specification sets a limit.
- [One worker builds everything, so mistakes in shared parts show late] → The tasks start with the shared parts, and each group ends with a build and a commit.
- [`next build` in a worktree sometimes fails in `next/font/google` with "Cannot read properties of null (reading '1')"] → Run the build again. The next run usually passes.

## Migration Plan

The worker does not release anything. The coordinator does these steps:

1. Read the diff, build it, and run the checks again.
2. Archive `contact-form-email` first. Its requirements must be in `openspec/specs` before this change modifies them. A trial on 2026-12-30 with this order passed.
3. Merge into `feature/nextjs-migration` and push.
4. Write down the current production deployment, because it is the way back.
5. Release to production and look at the live pages on all routes.
6. If something is wrong, promote the old deployment again.
7. Archive this change, remove the worktree and close the tab.

## Open Questions

The user did not answer these questions yet, so the change uses the safe answer in brackets:
- Does the office take emergency reports in its hours? (The site does not claim it.)
- What is the text of the data protection clause? (No box until the text arrives.)
- Is 327 788 988 the right number of LPEC? (The number stays as it is on the site today.)
- Does the cooperative accept the short names of the documents? (They go live and are listed in `poprawki-dla-spoldzielni.md`.)

## File ownership

This is the only active implementation change, so the worker owns the code. May edit: `src/**`, `public/**`, `openspec/changes/ui-redesign/**`, and the script `test` in `package.json`.
Must not edit: `next.config.ts`, `openspec/specs/**`, other changes, `openspec/config.yaml`, `vercel.json`, `.vercelignore`, `package-lock.json`, `src/instrumentation-client.ts`, and the mock folder in `/home/cymm/mocks`.
