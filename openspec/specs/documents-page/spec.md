# documents-page Specification

## Purpose
TBD - created by archiving change ui-redesign. Update Purpose after archive.
## Requirements
### Requirement: Documents are grouped by topic
`/dokumenty` SHALL show its 20 documents in five groups: "Wzory do wypełnienia", "Opłaty", "Mieszkanie i budynek", "Statut" and "Praca Spółdzielni". Each document SHALL have a short name and a line with its official name or its content. The statutes of 2013, 2010 and 2008 SHALL be folded under one line.

#### Scenario: Groups
- **WHEN** `/dokumenty` is loaded
- **THEN** the five headings are visible, 17 documents are visible, and the line "Starsze wersje statutu: 2013, 2010, 2008" opens the other three

### Requirement: Every document opens as a PDF file
Every document on `/dokumenty` SHALL link to a PDF file. The link SHALL cover the whole row, and SHALL tell the format and the number of pages. The three forms SHALL have the green button "Podgląd", which opens the PDF file, and a navy button that downloads the original DOC or ODT file.

#### Scenario: Files
- **WHEN** every link on `/dokumenty` is requested
- **THEN** each answer has status 200, each PDF answer has the type `application/pdf`, and the number of pages in the text matches the file

#### Scenario: Forms
- **WHEN** a visitor looks at "Pełnomocnictwo na Walne Zgromadzenie"
- **THEN** "Podgląd" opens the PDF file and "Pobierz ODT" downloads the ODT file

### Requirement: A PDF file has the same words as its original
Every PDF file that was made from a DOC or ODT file SHALL contain all words of that file in the same order. Printed page numbers and letter spacing are not differences.

#### Scenario: Comparison
- **WHEN** the text of each of the 18 converted PDF files is compared with the text of its original
- **THEN** no word is missing, added or changed

### Requirement: Original files keep their addresses
Every file that was in `public/documents` before this change SHALL stay there with the same name and the same bytes.

#### Scenario: Old link to a file
- **WHEN** a visitor opens `/documents/Statut_ob_29.04.2013.doc` from an old link
- **THEN** the original file is downloaded

### Requirement: Search finds documents by any of their names
The search on `/dokumenty` SHALL look in the short name, the description and the official title from the old page. It SHALL ignore upper case and Polish letters. While a search is active, folded statutes that match SHALL be visible, and groups without a match SHALL be hidden. If nothing matches, the page SHALL say so and SHALL show the office number.

#### Scenario: Without Polish letters
- **WHEN** a visitor types "oplaty"
- **THEN** the documents of the group "Opłaty" that match are visible, and groups without a match are hidden

#### Scenario: Official title
- **WHEN** a visitor types "stolarki", a word from the old title "Regulamin wymiany i finansowania stolarki okiennej"
- **THEN** "Wymiana okien" is visible

#### Scenario: No match
- **WHEN** a visitor types "xyz"
- **THEN** a message says that there is no such document and shows 81 532 84 43 as a link

### Requirement: The page for tenders is useful without a tender
When there is no tender, `/przetargi` SHALL say so in one sentence and SHALL link to the rules for tenders. When `src/lib/data/tenders.ts` has a tender, the page SHALL show its title, deadline, description and attachments.

#### Scenario: No tender
- **WHEN** the list of tenders is empty
- **THEN** the page says that no tender is open, and shows "Regulamin organizowania przetargów" as a PDF link

#### Scenario: One tender
- **WHEN** the list has one tender with two attachments
- **THEN** the page shows the title, the deadline, the description and two download links, and does not scroll sideways at 390 px

