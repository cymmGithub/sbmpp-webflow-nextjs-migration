# Measurements

Measured on 2026-12-30 on the production build (`npm run build`, `next start`) on this laptop, with Chrome.

## Weight on a phone

The window is 390×844 with DPR 3, and the cache is empty. "Start" is the data 6.5 seconds after loading. "Whole page" is the data after a scroll to the end.

| Page | Start | Whole page | Limit | Fonts | Height |
|---|---|---|---|---|---|
| `/` | 1,341 KB | 1,490 KB | 1,600 KB | 163 KB | 3,043 px |
| `/kontakt` | 443 KB | 546 KB | 640 KB | 163 KB | 3,434 px |
| `/dokumenty` | 473 KB | 570 KB | 770 KB | 163 KB | 3,996 px |
| `/historia` | 574 KB | 2,609 KB | 2,700 KB | 163 KB | 10,057 px |

`/historia` is 91 KB below its limit. The first measurement gave 2,711 KB. Four changes brought it down: the footer links no longer load the data of other pages in advance, the scan of the statute has the right width hint, `domy.svg` lost the shapes outside its frame, and the two engravings at the top hold the color of the page instead of transparency (59 KB instead of 131 KB).

On a connection that Chrome rates as 3G, it loads two more house photos of the home page before the scroll. This is a rule of the browser for lazy pictures.

The home page loads one film file: `film-telefon.av1.mp4` below 1000 px and `film.av1.mp4` from 1000 px.

## Speed on a slow phone

The connection is LTE with 1.6 Mb/s and 150 ms, and the processor is 4 times slower. The number is the time until the largest part of the first screen is visible (Largest Contentful Paint). `/` and `/historia` show the range of three runs, the other two pages show one run.

| Page | Before | Now | Limit |
|---|---|---|---|
| `/` | 3.2 s | 1.7 to 2.1 s | 2.5 s |
| `/kontakt` | not measured | 1.1 s | 2.5 s |
| `/dokumenty` | not measured | 1.2 s | 2.5 s |
| `/historia` | 3.3 s | 1.7 to 1.8 s | 2.5 s |

These numbers come from the local server. After the release on 2026-12-30 the live site was slower. `/` took 2.6 to 4.7 s in ten runs, so it is above the limit, and `/historia` took 2.0 to 2.6 s in four runs. The network of the test computer was unstable during these runs.

The live site uses HTTP/2, so all files start at the same time and share the slow connection. On the home page the first picture (46 KB) competes with six font files (163 KB), the scripts and the film. The local server uses HTTP/1.1, where the browser loads only a few files at a time. Through a relay that slows down the whole connection, the first picture took 3.1 to 3.5 s in three runs, and the first text took 2.4 to 3.1 s.

Two corrections were tested on the live site. Only the test browser held the files back, so the site did not change. The middle value of four runs was 3.5 s without a correction, 3.4 s with a later film, and 3.0 s with a later film and later italic fonts. These two corrections are not enough to reach the limit.

## Smoothness of the painting

110 frames on the home page while a house takes on color. The numbers are the worst of four runs.

| Processor | Median | 95th percentile | Longest frame | Limit for the 95th percentile |
|---|---|---|---|---|
| Normal | 16.7 ms | 16.8 ms | 33.3 ms | 67 ms |
| 4 times slower | 16.7 ms | 50 ms | 50.1 ms | 67 ms |

## Sharpness of the pictures

The number says how far the browser stretches the picture that hurts most. 1 is the full sharpness of the screen. Pictures whose source file is too small are not in this table.

| Window | Stretched by |
|---|---|
| 390 px, DPR 3 | 1.74 (a smaller file on purpose, because of the weight) |
| 390 px, DPR 2 | 1.36 |
| 600 px, DPR 2, and 768 px, DPR 2 | not stretched |
| 768 px, DPR 1 | 1.29 |
| 999 px and 1000 px, DPR 1 | not stretched |
| 1440 px, DPR 1 | 1.30 |
| 1440 px, DPR 2 | not stretched |

## First screen of a phone

| Page | Element | Distance from the top | Limit |
|---|---|---|---|
| `/` | "Zadzwoń" | 554 px | 620 px |
| `/kontakt` | first emergency number | 608 px | 660 px |
| `/strefa-mieszkanca` | "Przejdź do logowania" | 273 px | 340 px |

## Run the tests again

1. Start the production build on port 3177.
2. Run `node tools/site-weight.js <path of playwright-core>` for the weight and the smoothness.
3. Run `node tools/site-test.js <path of playwright-core> <part>` for each part: `widths`, `time`, `home`, `pages`, `defaults`, `readable`, `sharp`.

The form needs the development server with a local stand-in for the mail provider (design decision 13), because `checkBotId()` refuses requests on a local production build.

If a picture never answers and a test stops with a timeout, start the server again. `next start` reads the source of a picture when somebody asks for it for the first time. If this visitor leaves in the first milliseconds, that picture stays blocked until the server starts again. A test on 2026-12-30 stopped 18 pictures this way, and 15 of them never answered later. This code of Next.js runs only in its own server. Vercel makes the pictures with its own service.
