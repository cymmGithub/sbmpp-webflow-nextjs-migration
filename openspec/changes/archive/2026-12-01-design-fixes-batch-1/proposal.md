## Why

The design review of the staging site found small problems that residents notice, and the user approved fixing them (artifact items D1, D2, D3, D5, and later D12):
- article text is too faint
- grey text on tan cards fails WCAG AA
- the org chart scrolls sideways on phones
- landline numbers display as "+81 …", which is Japan's country code
- footer text on tan fails WCAG AA on every page (D12)

The audience skews older, so readability and correct contact details matter more than pixel parity. All but D5 simply restore what the live site does.

## What Changes

- **D1:** article paragraphs and list items on `/ogloszenia/[slug]` use the primary text colour (#302f2d, 13.37:1), as on live
- **D2:** descriptions on tan surfaces (`/dokumenty` cards, the `/ogloszenia` featured description) use the primary text colour (10.9:1, was 4.26:1), as on live. Extended to the `/dokumenty` list view and the `/ogloszenia` archive rows, so grid and list views show descriptions in one colour (13.37:1 on white, was 5.23:1)
- **D3:** `/schemat-organizacyjny` no longer overflows horizontally at 360–390 px; the box titles wrap and scale
- **D5:** landline numbers display in Polish local format ("81 532 84 43", "81 534 29 93", "81 744 23 45"), including the hardcoded number on `/strefa-mieszkanca` (was "+ 81 532 84 43"). `tel:` links are unchanged (+48). This is a deliberate improvement over live
- **D12:** footer "©", "SBMPP." and "Lublin 2026" use live's #49494b (7.32:1 on tan, was #6f6c67 at 4.26:1). The email and the credit link already matched live

## Capabilities

### New Capabilities
- `text-readability`: minimum contrast for body text on the article and tan-card surfaces
- `mobile-layout`: no horizontal page overflow on narrow phones for the org chart
- `contact-details`: phone numbers display in a dialable Polish format that matches their `tel:` link

### Modified Capabilities
<!-- none -->

## Impact

- `src/app/ogloszenia/[slug]/page.module.css` (text classes only), `src/app/ogloszenia/page.module.css` (featured and archive-row descriptions), `src/app/dokumenty/page.module.css`
- `src/app/schemat-organizacyjny/page.module.css` and `page.tsx` (the title's `&nbsp;`s)
- `src/lib/data/contact.ts` (three `value` strings), `src/app/strefa-mieszkanca/page.tsx` (line 49)
- `src/components/layout/Footer.module.css` (`.text` colour)
