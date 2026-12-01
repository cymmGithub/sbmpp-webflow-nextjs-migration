# contact-form Specification

## Purpose
TBD - created by archiving change deploy-vercel-staging. Update Purpose after archive.
## Requirements
### Requirement: Contact form never reports false success
While no email delivery is wired, the contact form SHALL be visibly inactive. It SHALL direct visitors to the cooperative's email and phone, and SHALL NOT report a submission as sent.

#### Scenario: Visitor opens /kontakt
- **WHEN** a visitor views the contact form
- **THEN** a notice above the form states that the form is not active yet and links `mailto:sekretariat@sbmpp.lublin.pl` and the office phone from `contact.ts`, and all form fields and the submit button are disabled

#### Scenario: Direct submission to the server action
- **WHEN** the `submitContactForm` server action is invoked with valid data
- **THEN** it returns `success: false` with the same notice text, and no success toast is shown

