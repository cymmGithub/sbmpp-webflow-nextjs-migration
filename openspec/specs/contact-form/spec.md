# contact-form Specification

## Purpose
TBD - created by archiving change deploy-vercel-staging. Update Purpose after archive.
## Requirements
### Requirement: Contact form never reports false success
The contact form SHALL report success only after the email provider has accepted the message, with one exception: honeypot-flagged bot submissions get a silent success with nothing sent. When email delivery is not configured (no `RESEND_API_KEY` at build time), the form SHALL be visibly inactive and direct visitors to the cooperative's email and phone.

#### Scenario: Visitor opens /kontakt without delivery configured
- **WHEN** the site is built without `RESEND_API_KEY` and a visitor views the contact form
- **THEN** a notice above the form states that the form is not active yet and links `mailto:sekretariat@sbmpp.lublin.pl` and the office phone from `contact.ts`, and all form fields and the submit button are disabled

#### Scenario: Direct submission without delivery configured
- **WHEN** the `submitContactForm` server action is invoked with valid data and no `RESEND_API_KEY`
- **THEN** it returns `success: false` with the notice text, and no success message is shown

#### Scenario: Provider failure
- **WHEN** Resend returns an error or the call throws
- **THEN** the action returns `success: false`, the visitor sees an error next to the submit button that names the email and phone fallback, the text that the visitor typed stays in the form, and the logs contain neither the message body nor the visitor's email

### Requirement: Valid submissions are emailed to the office
With delivery configured, each valid, human submission SHALL be sent as one plain-text email from `formularz@sbmpp.lublin.pl` to `zarzad@sbmpp.lublin.pl`, with Reply-To set to the visitor's email.

#### Scenario: Successful submission
- **WHEN** a visitor submits a valid full name, email, subject and message
- **THEN** exactly one email arrives at `zarzad@sbmpp.lublin.pl` with the visitor's fields in the body and Reply-To equal to the visitor's email, and the visitor sees the success message in place of the form

#### Scenario: No auto-reply
- **WHEN** any submission is processed
- **THEN** no email is sent to the visitor's address

#### Scenario: Header injection attempt
- **WHEN** the subject contains CR or LF characters
- **THEN** they are removed before sending, and no extra headers are created

### Requirement: Bots and oversized input are rejected
The server action SHALL reject submissions flagged by BotID, drop honeypot-filled submissions without sending, and enforce field length limits server-side.

#### Scenario: BotID flags the request
- **WHEN** `checkBotId()` reports a bot
- **THEN** the action returns `success: false` and sends nothing

#### Scenario: Honeypot filled
- **WHEN** the hidden honeypot field is non-empty
- **THEN** nothing is sent and the action returns `success: true`

#### Scenario: Oversized field
- **WHEN** any field exceeds its `maxLength` (256, or 5000 for the message)
- **THEN** the action returns `success: false` with a validation message and sends nothing

### Requirement: The form has four fields
The form SHALL ask for "Imię i nazwisko", "Adres e-mail", "Temat" and "Wiadomość". All four SHALL be required.

#### Scenario: Fields
- **WHEN** `/kontakt` is loaded with delivery configured
- **THEN** the form has exactly these four visible fields, and the first two offer the data that the browser stored for a name and an email

### Requirement: Errors stand next to their fields
If a field is empty or the email address is not valid, the form SHALL NOT send anything, SHALL show a message below each wrong field, and SHALL move the focus to the first wrong field. A message SHALL disappear when the visitor corrects its field.

#### Scenario: Empty form
- **WHEN** a visitor submits the empty form
- **THEN** four messages are visible, each is connected to its field for screen readers, the focus is on "Imię i nazwisko", and no request is sent

#### Scenario: Correction
- **WHEN** the visitor then types a name
- **THEN** the message below "Imię i nazwisko" disappears and the other three stay

### Requirement: The result replaces the form
After the provider accepts the message, the text "Wiadomość wysłana" SHALL replace the form, SHALL take the focus, and SHALL show the office number for urgent matters.

#### Scenario: Message accepted
- **WHEN** the server action returns `success: true`
- **THEN** the form is no longer visible, and the text "Wiadomość wysłana" is visible and has the focus

### Requirement: No placeholder for a missing legal text
The live site SHALL NOT show an empty box or a placeholder for the data protection clause. When the cooperative gives the text, the text SHALL stand between the message field and the submit button.

#### Scenario: Clause not available
- **WHEN** `/kontakt` is loaded before the cooperative gives the text
- **THEN** the page has no box with a dashed border and no text about a missing clause

