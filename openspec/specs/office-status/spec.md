# office-status Specification

## Purpose
TBD - created by archiving change ui-redesign. Update Purpose after archive.
## Requirements
### Requirement: The site shows the current state of the office
The site SHALL work out the state of the office from the opening hours (Monday 8:00 to 18:00, Tuesday to Thursday 7:00 to 15:00, Friday 7:00 to 13:00), from the current time in the time zone Europe/Warsaw, and from the Polish public holidays. The time zone of the visitor's device SHALL NOT change the result.

#### Scenario: Office open
- **WHEN** the time in Warsaw is Wednesday 2026-12-30 10:00
- **THEN** the office state reads "Czynne dziś do 15:00"

#### Scenario: Before opening
- **WHEN** the time in Warsaw is Wednesday 2026-12-30 06:30
- **THEN** the office state reads "Nieczynne, otwieramy dziś o 7:00"

#### Scenario: After closing
- **WHEN** the time in Warsaw is Wednesday 2026-12-30 20:00
- **THEN** the office state reads "Nieczynne, otwieramy jutro o 7:00"

#### Scenario: Holiday before a weekend
- **WHEN** the time in Warsaw is Thursday 2026-12-31 20:00
- **THEN** the office state reads "Nieczynne, otwieramy w poniedziałek o 8:00", because Friday 2027-01-01 is a public holiday

#### Scenario: Movable holidays
- **WHEN** the date in Warsaw is Easter Monday 2027-03-29 or Corpus Christi 2027-05-27
- **THEN** the office state reads "Nieczynne" for the whole day

#### Scenario: Device in another time zone
- **WHEN** a device in New York opens the page at the same moment as a device in Lublin
- **THEN** both show the same office state

### Requirement: Emergency boxes always show every emergency number
Every emergency box SHALL always show both numbers for water, sewage and electricity (81 744 23 45 and 600 270 498) and both numbers for heating and hot water (993 and 327 788 988), at every time of day.

#### Scenario: Working hours
- **WHEN** a visitor opens `/`, `/kontakt` or the sheet "Awaria" on Wednesday at 10:00
- **THEN** the four emergency numbers are visible as links

### Requirement: The emergency text claims only what the official hours say
The text "Teraz odbiera pogotowie" SHALL appear only in the official hours of the emergency line: Monday to Friday from 15:00 to 7:00, and the whole day on weekends and public holidays. At other times the text SHALL say when the line starts and whether the office is open. The site SHALL NOT say that the office takes emergency reports, because the cooperative did not confirm it.

#### Scenario: Emergency line on duty
- **WHEN** the time in Warsaw is Wednesday 20:00, Sunday 12:00, or noon on a public holiday
- **THEN** the text reads "Teraz odbiera pogotowie"

#### Scenario: Office open, line not on duty
- **WHEN** the time in Warsaw is Wednesday 10:00
- **THEN** the text reads "Pogotowie odbiera od 15:00. Biuro czynne dziś do 15:00.", and the office number is shown with it

#### Scenario: Nobody on duty after the office closes
- **WHEN** the time in Warsaw is Friday 14:00
- **THEN** the text reads "Pogotowie odbiera od 15:00. Biuro jest już zamknięte."

#### Scenario: Nobody on duty before the office opens
- **WHEN** the time in Warsaw is Monday 07:30
- **THEN** the text reads "Pogotowie odbiera od 15:00. Biuro otwieramy dziś o 8:00."

### Requirement: The page is right before its script runs
The HTML from the server SHALL contain the official hours of the office and of the emergency line, not a current state. The current state SHALL replace them after the page loads, and SHALL be refreshed at least once a minute. React SHALL NOT report a difference between the server HTML and the first client render.

#### Scenario: No JavaScript
- **WHEN** `/` or `/kontakt` is opened with JavaScript off
- **THEN** the page shows the office hours, the hours of the emergency line and all phone numbers

#### Scenario: Page left open
- **WHEN** a visitor keeps `/kontakt` open from 14:59 to 15:01 on a Wednesday
- **THEN** the office state changes to "Nieczynne, otwieramy jutro o 7:00" without a reload

### Requirement: Today's hours stand out
The table of opening hours SHALL show the row for the current day in bold. On weekends and public holidays no row SHALL be bold.

#### Scenario: Wednesday
- **WHEN** `/kontakt` is opened on a working Wednesday
- **THEN** the row "Wtorek – czwartek" is bold and the other rows are not

