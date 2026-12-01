# content-accuracy Specification

## Purpose
TBD - created by archiving change copy-and-accent-fixes. Update Purpose after archive.
## Requirements
### Requirement: Mechanical copy errors are corrected
Text in the site's data files SHALL contain no words run together by a paste error, no misspelling of "pełnomocnictwa", and no "Budowlano Mieszkaniowej" without its hyphen.

#### Scenario: Walne post text
- **WHEN** `/ogloszenia/walne-zgromadzenie` is loaded
- **THEN** the text reads "na dzień", "sprawozdania Zarządu", "z tymi", "ul. Granicznej" and so on, and a scan for a lowercase letter directly followed by an uppercase letter inside a word finds no paste artifacts

#### Scenario: Document titles
- **WHEN** `/dokumenty` is loaded
- **THEN** "pełnomocnictwa" is spelled correctly, and every "Budowlano-Mieszkaniowej" has its hyphen

### Requirement: Factual corrections are sourced
The walne post date, the truncated document descriptions and the statute descriptions SHALL change only when a primary source supports the new text: the document file itself, or live's structured data. Otherwise they SHALL stay as on live and be listed as open questions for the cooperative.

#### Scenario: Statute description
- **WHEN** a statute description is changed
- **THEN** the correction list quotes the passage from the statute document that supports the new wording

#### Scenario: Unsourced item
- **WHEN** no primary source settles an item
- **THEN** the site text is unchanged, and the item appears under the open questions in the correction list

### Requirement: Corrections are handed to the cooperative
Every deliberate difference from live copy made by this change SHALL be recorded in a Polish correction list giving the page or document, the old text, the new text and the source.

#### Scenario: Correction list complete
- **WHEN** the change is complete
- **THEN** `poprawki-dla-spoldzielni.md` lists every text change in the data-file diff, one entry each, and the open questions

