# article-rich-content Specification

## Purpose
TBD - created by archiving change sync-live-content. Update Purpose after archive.
## Requirements
### Requirement: Articles render lists
Article content SHALL support ordered and unordered list blocks.

#### Scenario: Ordered list block
- **WHEN** an article has a `list` block with `ordered: true` and N items
- **THEN** the page renders an `<ol>` with N `<li>` children, styled consistently with article paragraphs, and numbering begins at `start` when the block sets it

### Requirement: Articles render inline emphasis without raw HTML
Paragraph, heading and list text SHALL support bold and italic. Text SHALL be rendered as React elements, never via `dangerouslySetInnerHTML`.

#### Scenario: Bold and italic
- **WHEN** a paragraph's text contains the bold and italic markers
- **THEN** those spans render as `<strong>` and `<em>`, and all other characters render literally

#### Scenario: Markup-like input is inert
- **WHEN** a text contains `<script>` or other HTML-like characters
- **THEN** it renders as literal text

