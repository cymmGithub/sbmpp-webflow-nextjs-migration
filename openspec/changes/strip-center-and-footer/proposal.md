## Why

After a step to another house, the strip "100 lat" on `/` stops beside the center and jumps to the center later. In Firefox the distance is 163 px at a width of 1440 px and 51 px at 390 px. WebKit, the engine of Safari, sometimes does the same. On the live site, the strip was off the center 0.5 s after a step and in the center after 0.9 to 1.7 s. An earlier measurement in Firefox showed the jump after about 2 s.

The footer also has the link "Autor strony", which has to go (decision of 2026-12-31).

## What Changes

- The strip stops with the current house in the center, without a second movement.
- The footer no longer has the link "Autor strony". The sentence about the jubilee and "© SBMPP." stay.

## Capabilities

### New Capabilities
<!-- none -->

### Modified Capabilities
- `home-page`: the strip does not move again after it stops
- `site-navigation`: the footer has no link to the author of the site

## Impact

- `src/app/HundredYears.module.css`, and `src/app/HundredYears.tsx` only if the styles need it
- `src/components/layout/Footer.tsx`
- The archived change `2026-12-30-ui-redesign`: a new check in `tools/site-test.js`, and one line in `poprawki-dla-spoldzielni.md`, because that list still names the link
- No new files for visitors, no new dependencies
