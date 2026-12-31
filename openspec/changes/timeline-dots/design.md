## Context

From 1000 px, `.entry` has `display: contents`. The `h2` and `.content` are two floats in the same column, 9rem from the axis. The dot is `.entry > h2::before` and the year is `.entry > h2 span`. Both have a fixed distance from the top of the `h2`, but the photo starts below the name of the house, and its height depends on its ratio and on the width of the column. So no fixed distance can fit all photos.

The mock is in `~/mocks/sbmpp-claude/os-czasu/` (http://127.0.0.1:3900/sbmpp-claude/os-czasu/, key 3 for variant B). It works out the positions with a script. That was enough for a picture, but not for the site.

## Decisions

1. Styles set the position, not a script. The page then has the right positions without JavaScript, before the photos load, and after a change of the window size. The dot and the year need a box that has the height of the photo, for example a wrapper around the photo that is as wide as the column, with the dot and the year at `top: 50%`. The worker can choose another solution if it needs no script and no fixed distances for single houses.
2. The year stands between the dot and its photo. Its center is 68 px from the edge of the column, and its size is 2.6rem. In the mock at 1000 and 1838 px, no year touches a photo or a text, the smallest distance between a year and a photo is 21 px ("2000"), and the smallest distance between two dots is 106 px.
3. An entry with two houses has one dot and one year. They follow the photo that is next to the axis: the first photo for an entry on the right side, the last photo for an entry on the left side. The entry of 1925 uses the scan of the statute as its photo.
4. The `h2` with its `id` stays before the houses. The links `#r1925`, `#r1960` and `#r1983` lead there, and a screen reader reads the year before the names. If the visible year becomes a second element, hide it from screen readers, so that they read each year once.
5. Below 1000 px nothing changes.

## Risks

- `.small .house` is 78% wide, and the statute is 50% wide. If the box of the dot has the width of the photo, the dot leaves the axis. The horizontal position must always come from the column.
- `overflow: hidden` on the frame of a photo cuts off a dot that is inside the frame, and the dot must not be a part of the button, because a click on it then opens the photo.
- `--year-height` and the negative margin of `.content` make sure that the next year starts lower. If the `h2` loses its height, the entries can change places. Compare the positions of all photos before and after: they must stay the same.
- The painter of the drawings reads the box of `[data-paint]`. Do not put a new element between that frame and its picture.
- A link such as `#r1960` scrolls to the `h2`, but the visible year now stands lower. Make sure that the year is on the screen after the jump at 1440×900 and 1024×768.

## File ownership

`src/app/historia/Timeline.tsx`, `src/app/historia/Timeline.module.css`, this folder, and in the archived change `2026-12-30-ui-redesign` the file `tools/site-test.js`.
