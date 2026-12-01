# contact-details Specification

## Purpose
TBD - created by archiving change design-fixes-batch-1. Update Purpose after archive.
## Requirements
### Requirement: Landline numbers display in dialable Polish format
Displayed landline numbers SHALL use the Polish local format with the Lublin area code ("81 532 84 43"), and SHALL correspond to their `tel:` link (+48 81 …). No displayed number may begin with "+81".

#### Scenario: Contact page numbers
- **WHEN** `/kontakt` is loaded
- **THEN** the office phone, fax and emergency landline read "81 532 84 43", "81 534 29 93" and "81 744 23 45", and no visible text on the site starts a phone number with "+81"

#### Scenario: Links unchanged
- **WHEN** a visitor taps a displayed landline number
- **THEN** its `tel:` href is the same +48 number as before

