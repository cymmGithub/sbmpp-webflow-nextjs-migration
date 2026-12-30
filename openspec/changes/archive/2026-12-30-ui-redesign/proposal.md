## Why

sbmpp.lublin.pl went live on Vercel on 2026-12-29 as a copy of the old Webflow page. On a phone (390×844 px) the information that residents need is hard to reach. The home page shows no phone number, the first emergency number stands 899 px down the contact page, the login button of the resident zone starts at the lower edge of the first screen, and 18 of 20 documents are Word files or similar files that many phones cannot open.

The user approved a redesign on 2026-12-30. It fixes these problems and keeps the original colors, typefaces, frames and film. This change builds the approved design and puts it on the live site.

## What Changes

The numbers are the numbers of the changes on the approved comparison page. The tasks refer to them.

Home page
- (1) The film stays on top. It is 1920 px wide instead of 1280, a phone gets its own file, and a button stops and replays it.
- (2) The office and the emergency numbers come right after the film, and the page says who answers now.
- (3) The latest announcements are on the home page. An event gets the stamp "Termin minął" after its start.
- (4) One strip shows the statute of 1925 and all 21 houses. It replaces the collage of three photos.

Historia
- (5) The axis, the engravings and the quotes stay. Every house starts as a golden drawing and takes on color when it enters the screen.
- (6) The axis breaks between 1933 and 1960.
- (7) A drawn map with street names shows how the cooperative grew from 1925 to 2000. It replaces the picture of the map.

Kontakt
- (8) The beige frames stay. Today's hours are bold, the emergency numbers are sorted by what broke, and the departments have their own frame.
- (9) The form has 4 fields instead of 5, errors stand next to the fields, and the result replaces the form.
- (10) A drawn map of the area and a photo of the house replace the Google map.

Dokumenty and Przetargi
- (11) Documents are grouped by topic, have short names, and the search accepts words without Polish letters.
- (12) Every document opens as a PDF file. The green and the navy button stay at the three forms.
- (15) Przetargi says in one sentence that there is no tender, and shows the rules.

Ogłoszenia
- (13) A calendar card with the date of the event replaces the 3D graphic.
- (14) The article about the meeting starts with the facts, and the agenda is a real numbered list. The words of the notice stay the same.

Other pages and shared parts
- (16) The board page keeps its diagram, fits a phone, and is called "Rada i Zarząd". Its address stays `/schemat-organizacyjny`.
- (17) The login card comes first on a phone, next to a real photo of Solna 5.
- (18) Phones get a black bar at the bottom with Biuro, Awaria, Dokumenty and Strefa.
- (19) Computers get a beige strip above the header with the phone numbers.
- (20) The menu is one flat list with the label "Menu". The header on phones is 72 px high instead of 88 px, and it hides when the visitor scrolls down.
- (21) The footer has the address, the phone number, e-mail links and all pages.

This change also ends the rule that the Webflow page is the source of truth, because that page no longer exists.

## Capabilities

### New Capabilities
- `office-status`: the current state of the office and of the emergency line, from the official hours, public holidays and Warsaw time
- `painted-images`: houses that start as a drawing and take on color, with a plain photo as the safe default
- `home-page`: the film, quick contact, announcements and the strip with 21 houses
- `history-page`: the timeline, the break of the war years and the map that grows
- `site-navigation`: header, menu, contact strip, bottom bar and footer
- `documents-page`: topic groups, PDF files, search, original files and the page for tenders

### Modified Capabilities
- `article-rich-content`: lists can hold a second level
- `blog-image-rendering`: the featured card and the 700 px meeting graphic no longer exist
- `blog-layout`: calendar card, stamp, facts box and announcement rows replace the layout copied from Webflow
- `contact-details`: numbers and addresses are links, and the page needs no outside map
- `contact-form`: four fields, errors next to fields, result in place of the form
- `content-accuracy`: legal notices and house histories keep their words, and every changed word is reported to the cooperative
- `documents-mobile`: new limits for the grouped page
- `live-content-parity`: removed, because the Webflow page is gone
- `mobile-layout`: no sideways scroll on any page from 320 px, weight limits, login button on the first screen
- `text-readability`: one contrast rule for all text replaces rules for elements that disappear

## Impact

- Code: all pages under `src/app`, `src/components`, `src/lib/data`, `src/lib`, and `src/app/globals.css`.
- Server action of the form: the fields `imie` and `nazwisko` become one field `nazwa`. Sending, bot protection and the recipient stay as they are.
- Files: new film files, house photos and drawings, two maps, paint edges, and 19 new PDF files in `public/`. The original documents keep their addresses.
- Fonts: Merriweather goes away, because no page uses it.
- Dependencies: none are added.
- Addresses: every current page address keeps working.
- Specifications: the open change `contact-form-email` touches the same capability `contact-form`, so it must be archived before this change.
