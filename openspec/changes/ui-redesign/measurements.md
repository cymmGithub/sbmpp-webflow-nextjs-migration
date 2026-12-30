# Measurements

Measured on 2026-12-30 on the production build (`npm run build`, `next start`) on this laptop, with Chrome.

## Weight on a phone

The window is 390×844 with DPR 3, and the cache is empty. "Start" is the data 6.5 seconds after loading. "Whole page" is the data after a scroll to the end.

| Page | Start | Whole page | Limit | Fonts | Height |
|---|---|---|---|---|---|
| `/` | 1,379 KB | 1,526 KB | 1,600 KB | 163 KB | 3,043 px |
| `/kontakt` | 447 KB | 549 KB | 640 KB | 163 KB | 3,434 px |
| `/dokumenty` | 496 KB | 573 KB | 770 KB | 163 KB | 3,907 px |
| `/historia` | 648 KB | 2,683 KB | 2,700 KB | 163 KB | 10,057 px |

`/historia` is only 17 KB below its limit. The first measurement gave 2,711 KB. Three changes brought it down: the footer links no longer load the data of other pages in advance, the scan of the statute has the right width hint, and `domy.svg` lost the shapes outside its frame. A new house photo can bring the page above the limit.

The home page loads one film file: `film-telefon.av1.mp4` below 1000 px and `film.av1.mp4` from 1000 px.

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
