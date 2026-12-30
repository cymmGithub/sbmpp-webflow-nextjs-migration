## ADDED Requirements

### Requirement: Contact data are links
Every phone number on the site SHALL be a `tel:` link and every e-mail address SHALL be a `mailto:` link. The fax number is the only exception.

#### Scenario: All pages
- **WHEN** any page is loaded
- **THEN** every visible phone number except 81 534 29 93, and every visible e-mail address, is a link that starts a call or an e-mail

### Requirement: The contact page sorts contacts by need
`/kontakt` SHALL show in this order: the office state with the call button and the hours, the emergency numbers sorted by what broke, and the departments. The departments SHALL be Sekretariat, Administracja, Księgowość and Faks with the numbers and addresses from `src/lib/data/contact.ts`.

#### Scenario: First emergency number on a phone
- **WHEN** `/kontakt` is loaded at 390×844
- **THEN** the upper edge of the first emergency number is at most 660 px from the top of the page

### Requirement: The contact page needs no outside map
`/kontakt` SHALL show a drawn map of the area with the office marked, a photo of the house at Graniczna 23, the address and a link that opens a route. The site SHALL NOT load a map, a frame, a font or a script from another host. The link for the route SHALL open only when the visitor uses it.

#### Scenario: Requests to other hosts
- **WHEN** every page of the site is loaded and scrolled to its end
- **THEN** the browser sends no request to a host other than the site itself

#### Scenario: Route
- **WHEN** a visitor uses "Wyznacz trasę"
- **THEN** a new tab opens with a route to ul. Graniczna 23, 20-010 Lublin
