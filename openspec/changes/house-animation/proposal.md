## Why

The user reported that the change from the drawing of a house to its photo looks unsteady, because the drawing looks bigger than the photo. The drawings fit their photos within about 1 pixel in 500, so the files are correct. The faults are in the styles and in the timing:

- The photo has a torn paint edge, but the drawing fills its whole frame. Its lines stick out around the photo until the painting ends, and then they vanish.
- In the strip on `/`, the paint starts while the house still grows.
- The house that the visitor leaves jumps from color to sepia in one frame. If its painting is not complete, the paint disappears in one frame.
- When the visitor goes back, houses in sepia flash in full color before they become drawings again.

## What Changes

- The drawing gets the same paint edge as the photo.
- In the strip, the paint starts when the house has its full size. The photo is complete about 0.3 s later than before.
- The previous house turns to sepia gradually, and paint that is not complete fades away.
- A house that the strip skips never shows its colors.
- The site test gets the part `houses`, which checks these points.

## Capabilities

### New Capabilities
<!-- none -->

### Modified Capabilities
- `painted-images`: the drawing stays inside the paint edge of the photo from the first frame to the last
- `home-page`: the paint in the strip waits for the full size of the house, and the change to sepia is gradual

## Impact

- `src/components/ui/HouseImage.module.css`, `src/lib/paint.ts`, `src/app/HundredYears.tsx`
- `openspec/changes/archive/2026-12-30-ui-redesign/tools/site-test.js`: the new part `houses`. The file stays there, so that no second copy appears.
- No new files for visitors, no new dependencies. The speed of the home page is not part of this change.
