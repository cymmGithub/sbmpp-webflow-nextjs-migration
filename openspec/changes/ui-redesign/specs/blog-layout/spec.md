## REMOVED Requirements

### Requirement: Article header matches live
**Reason**: "Live" was the Webflow page, which no longer exists. The approved design has its own header.
**Migration**: See "Article header shows what the announcement is about" in this capability.

### Requirement: Article column matches live
**Reason**: The Webflow page is no longer the reference for widths.
**Migration**: See "Article header shows what the announcement is about" in this capability.

### Requirement: Related section matches live
**Reason**: The cards from Webflow are replaced by the same rows that the home page uses.
**Migration**: See "Other announcements follow the article" in this capability.

### Requirement: Listing matches live
**Reason**: The listing starts with the date of the event, not with the date of the entry.
**Migration**: See "The listing leads with the event" in this capability.

### Requirement: Featured card matches live's box without distortion
**Reason**: The calendar card replaces the featured image.
**Migration**: See "The listing leads with the event" in this capability.

## ADDED Requirements

### Requirement: The listing leads with the event
If the newest announcement has an event, `/ogloszenia` SHALL show it as a card in two halves. One half SHALL be a calendar card with the day, the month and the year, the weekday and the time. The other half SHALL show the title, the description with the place, and the author. The other announcements SHALL follow as rows with title, description, author and, if they have one, a picture. The date of the entry SHALL NOT be shown, because it is not the date of the event.

#### Scenario: Meeting
- **WHEN** `/ogloszenia` is loaded
- **THEN** the card shows "29", "czerwca 2026", "poniedziałek, 16:30", "Walne Zgromadzenie" and "ul. Okopowa 5", and the whole card is one link to `/ogloszenia/walne-zgromadzenie`

#### Scenario: Newest announcement without an event
- **WHEN** the newest announcement in the data has no event
- **THEN** the page shows it as a row, without an empty calendar card

### Requirement: Past events carry a stamp
An announcement whose event started in the past SHALL show the stamp "Termin minął" on `/`, on `/ogloszenia` and in its article. The browser SHALL decide this from the current time, so that no new build is needed. The stamp SHALL NOT cover any text.

#### Scenario: Before and after the event
- **WHEN** a page with an event is opened one minute before the start of the event, and again one minute after it
- **THEN** the first view has no stamp and the second view has the stamp

### Requirement: Article header shows what the announcement is about
The article SHALL start with the title and the description, and with the stamp if the event is past. It SHALL NOT show the author's name, a logo or the date of the entry in the header. The text column SHALL be centred and at most 928 px wide.

#### Scenario: Header
- **WHEN** `/ogloszenia/jubileusz` or `/ogloszenia/walne-zgromadzenie` is loaded at 1440×900
- **THEN** the header shows the title and the description, and the text column is at most 928 px wide and centred

### Requirement: An article about an event starts with the facts
An article with an event SHALL show a beige box with the date and time, the place, and the further facts from its data before the text.

#### Scenario: Meeting
- **WHEN** `/ogloszenia/walne-zgromadzenie` is loaded at 390×844
- **THEN** the box shows when and where the meeting takes place, where the documents can be read, and a link to the form for a representative as a PDF file

### Requirement: Other announcements follow the article
After the article the page SHALL show the heading "Pozostałe ogłoszenia" and the other announcements as rows that link to their pages.

#### Scenario: Rows after the article
- **WHEN** `/ogloszenia/jubileusz` is loaded
- **THEN** a row after the article links to `/ogloszenia/walne-zgromadzenie`
