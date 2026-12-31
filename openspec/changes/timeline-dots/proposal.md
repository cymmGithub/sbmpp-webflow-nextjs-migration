## Why

On `/historia`, from a width of 1000 px, the dots of the timeline do not stand level with their photos. Each dot is 112 to 228 px above the middle of its photo (measured at a width of 1838 px). The year stands on the other side of the axis, about 25 px from a photo or a text of another year, so a reader can connect it with the wrong house.

Variant B of the mock is the approved solution (decision of 2026-12-31).

## What Changes

- From a width of 1000 px, each dot stands at the middle height of its photo.
- The year moves to the side of its photo. It stands between the dot and the photo, at the same height as the dot, and it is a little smaller (2.6rem, before 3rem).
- Phones and tablets below 1000 px stay as they are.

## Capabilities

### New Capabilities
<!-- none -->

### Modified Capabilities
- `history-page`: the position of the dots and the years on computers

## Impact

- `src/app/historia/Timeline.module.css` and `src/app/historia/Timeline.tsx`
- The archived change `2026-12-30-ui-redesign`: the check of the timeline in `tools/site-test.js`, because it now demands the year on the other side
- No change of texts, no new files for visitors, no new dependencies
