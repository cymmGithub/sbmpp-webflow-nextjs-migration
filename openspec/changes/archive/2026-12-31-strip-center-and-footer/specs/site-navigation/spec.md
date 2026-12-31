## MODIFIED Requirements

### Requirement: The footer has the address and every page
The footer SHALL be on every page and SHALL show the name of the cooperative, the address, the office number, `sekretariat@sbmpp.lublin.pl` and `zarzad@sbmpp.lublin.pl` as links, links to all pages and the note about the jubilee. The footer SHALL NOT have a link to the author of the site.

#### Scenario: Resident zone
- **WHEN** `/strefa-mieszkanca` is loaded
- **THEN** the footer is visible there too

#### Scenario: Note about the jubilee
- **WHEN** a visitor reads the last line of the footer
- **THEN** it says "Strona została wykonana z okazji Jubileuszu 100-lecia Spółdzielni. © SBMPP." and has no link
