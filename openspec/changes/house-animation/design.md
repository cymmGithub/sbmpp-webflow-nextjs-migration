## Context

A frame has three layers: the drawing (gold color behind a mask made from the lines), the photo, and a canvas while the painting runs. The photo and the canvas have the mask `--mask` with the torn edge. The drawing had no such mask.

## Decisions

1. Two nested layers for the drawing. `.drawing` gets the torn edge, and its `::before` gets the lines. The first attempt put both masks on one element with `mask-composite: intersect`. In WebKit, the engine of Safari, the drawing then disappeared completely, so do not go back to that solution. The nested layers also need no new condition in `@supports`, and frames with a plain edge keep `--mask: none`.
2. The paint in the strip waits a fixed 450 ms, the same time as the growth in `.slide`. The script does not wait for the end of the transition, because no transition runs at the first view. Every move to another house starts the wait again, so the paint never starts on a house that is no longer in the middle. At the first view the wait stays at 160 ms, because the house has its full size already.
3. The hidden photo has the sepia filter from the start, and only a finished house loses it. A house that the strip skips goes directly from the drawing to sepia.
4. `paint()` returns a function that stops the painting. It can now also fade the canvas for 0.4 s before it removes it.

## Risks

- A change of `filter` can be slow on phones. With the processor 4 times slower at 390×844 and device pixel ratio 3, the 95th percentile of the frame time is 50 ms for one house and 33 ms for 12 fast steps. The limit is 67 ms. Nobody tested a real iPhone.

## File ownership

`src/components/ui/HouseImage.module.css`, `src/lib/paint.ts`, `src/app/HundredYears.tsx`, this folder, and `site-test.js` in the archived change `ui-redesign`.
