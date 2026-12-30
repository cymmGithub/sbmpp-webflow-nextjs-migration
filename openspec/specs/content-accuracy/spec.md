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
A fact in the cooperative's texts (a date, a number, a name or a rule) SHALL change only when a primary source supports the new text: the document file itself, or a statement of the cooperative. Otherwise the text SHALL stay as it is, and the item SHALL be listed as an open question for the cooperative.

#### Scenario: Statute description
- **WHEN** a statute description is changed
- **THEN** the correction list quotes the passage from the statute document that supports the new wording

#### Scenario: Unsourced item
- **WHEN** no primary source settles an item
- **THEN** the site text is unchanged, and the item appears under the open questions in the correction list

### Requirement: Corrections are handed to the cooperative
Every change that alters, shortens or removes words in the cooperative's texts SHALL record each difference in a Polish correction list in the folder of that change. An entry SHALL give the page or the document, the old text, the new text and the source or the reason.

#### Scenario: Correction list complete
- **WHEN** a change that touches the cooperative's texts is complete
- **THEN** `poprawki-dla-spoldzielni.md` in its folder lists every text change in the data files and pages, one entry each, and the open questions

### Requirement: Legal notices keep their wording
A notice of the General Meeting SHALL keep all words of the cooperative in their order. The layout, the list marks, the spaces and the punctuation MAY change. A summary of the facts MAY be added, but it SHALL NOT replace a part of the notice.

#### Scenario: Notice of 29 June 2026
- **WHEN** the words of the content of `walne-zgromadzenie` in `src/lib/data/announcements.ts` before this change are compared with the text of its article, without the list marks
- **THEN** every word is present in the same order, including the paragraph "Uwaga", the paragraph about the forms for a representative, and the full name of the cooperative in item 12 g)

### Requirement: Short names of documents are marked as ours
The short names and descriptions of documents that this site adds SHALL be listed for the cooperative, together with the official titles, so that the cooperative can correct them.

#### Scenario: List of names
- **WHEN** the change that adds short names is complete
- **THEN** its correction list has a table with the official title, the short name and the description of all 20 documents

