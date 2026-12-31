## Context

Each `.slide` is the snap element of the strip (`scroll-snap-align: center`) and also has `transform: scale(0.66)`, or `scale(0.5)` from a width of 1000 px. The origin of the scale is the left edge, and for earlier houses the right edge. The rules of CSS Scroll Snap say that the browser uses the box after the transform. The center of a house that is scaled to 0.5 from its left edge lies 160 px left of the center of its full box (640 px wide), and at a width of 390 px the distance is 50 px. These are the distances that the measurements show, apart from 1 to 3 px.

So `goTo()` scrolls to the center of the full box, but the browser stops at the center of the small box. When the house has its full size, the browser corrects the position.

## Decisions

1. The scale moves from `.slide` to its content (`.slide > *`), with the same origins, sizes and transition. The snap element then always has its full box, so all browsers and `centreOf()` use the same center. A trial with these styles on the live site gave at most 3 px after 0.5 s in Firefox, and 0 px after 0.9 s in all three engines.
2. `scroll-snap-type` stays. Without it, a swipe on a phone can stop between two houses.
3. The link leaves the footer completely, and nothing replaces it. The sentence about the jubilee stays word for word.

## Risks

- The button of a neighbor becomes as large as its full box, because only its content is small. A tap on the dark area beside a small house then moves the strip to that house. This is acceptable, but the frame for the keyboard focus must still fit the house in the middle.
- The painter reads the box of the item for a tap on the current house. That house has its full size, so the start of the paint must stay under the finger. Make sure of it.
- `site-test.js` finds the size of a house in its frame `[data-paint]`, or in the button. If a check reads the button, its result no longer says how large the house looks.

## File ownership

`src/app/HundredYears.module.css`, `src/app/HundredYears.tsx`, `src/components/layout/Footer.tsx`, this folder, and in the archived change `2026-12-30-ui-redesign` the files `tools/site-test.js` and `poprawki-dla-spoldzielni.md`.
