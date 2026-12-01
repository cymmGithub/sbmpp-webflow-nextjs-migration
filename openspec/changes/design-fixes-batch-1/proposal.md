## Why

The design review of the staging site found four small problems that residents notice, and the user approved fixing them (artifact items D1, D2, D3, D5):
- article text is too faint
- grey text on tan cards fails WCAG AA
- the org chart scrolls sideways on phones
- landline numbers display as "+81 …", which is Japan's country code

The audience skews older, so readability and correct contact details matter more than pixel parity. Three of the four simply restore what the live site does.

## What Changes

- **D1:** article paragraphs and list items on `/ogloszenia/[slug]` use the primary text colour (#302f2d, 13.37:1), as on live
- **D2:** descriptions on tan surfaces (`/dokumenty` cards, the `/ogloszenia` featured description) use the primary text colour (10.9:1, was 4.26:1), as on live
- **D3:** `/schemat-organizacyjny` no longer overflows horizontally at 360–390 px; the box titles wrap and scale
- **D5:** landline numbers display in Polish local format ("81 532 84 43", "81 534 29 93", "81 744 23 45"). `tel:` links are unchanged (+48). This is a deliberate improvement over live

## Capabilities

### New Capabilities
- `text-readability`: minimum contrast for body text on the article and tan-card surfaces
- `mobile-layout`: no horizontal page overflow on narrow phones for the org chart
- `contact-details`: phone numbers display in a dialable Polish format that matches their `tel:` link

### Modified Capabilities
<!-- none -->

## Impact

- `src/app/ogloszenia/[slug]/page.module.css` (text classes only), `src/app/ogloszenia/page.module.css` (featured description), `src/app/dokumenty/page.module.css`
- `src/app/schemat-organizacyjny/page.module.css` (and `page.tsx` only if markup must change)
- `src/lib/data/contact.ts` (three `value` strings)
