## Why

Design item D6, approved by the user. The announcements pages differ structurally from the live site, as documented in the archived `sync-live-content` drift report (items O5, J1, J4, J5, W2) and the lightbox measurements. Residents who know the live site will see a different blog layout, and the wider local featured card upscales the 700 px walne photo.

## What Changes

- **Article header** (`/ogloszenia/[slug]`): show the description and date under the title, as live does; remove the author name and logo.
- **Article column:** text column 840 px (local is 768), with the title aligned to that column as on live.
- **Related section:** the "Pozostałe ogłoszenia" heading is visually hidden, as on live, but stays available to screen readers. Related cards show date, title, description and "Przejdź", as on live.
- **Listing** (`/ogloszenia`): remove the local-only labels "Czytaj dalej" and "Starsze ogłoszenia"; author and date sit below the description, as on live.
- **Featured card:** matches live's box size (about 648 px wide at 1440), with `object-fit: cover`. Live uses `fill`, which stretches the photo about 13.6%, and we deliberately don't replicate that distortion.
- Update the dated example in the `blog-image-rendering` source-limited scenario to the new sizes.

## Capabilities

### New Capabilities
- `blog-layout`: structure of the announcements listing and article pages, matching the live site

### Modified Capabilities
- `blog-image-rendering`: the source-limited scenario's dated example changes, because the featured card box shrinks

## Impact

- `src/app/ogloszenia/page.tsx`, `src/app/ogloszenia/page.module.css`
- `src/app/ogloszenia/[slug]/ArticleContent.tsx` (header, related section; `<Image>` `sizes` only where the column width changes), `src/app/ogloszenia/[slug]/page.module.css`
- `src/lib/data/announcements.ts` only if a field the live layout needs is missing (none expected; `description` and `date` exist)
