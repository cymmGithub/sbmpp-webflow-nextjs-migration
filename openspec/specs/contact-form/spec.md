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
- **THEN** it returns `success: false` with the notice text, and no success toast is shown

#### Scenario: Provider failure
- **WHEN** Resend returns an error or the call throws
- **THEN** the action returns `success: false`, the visitor sees an error naming the email and phone fallback, and the logs contain neither the message body nor the visitor's email

### Requirement: Valid submissions are emailed to the office
With delivery configured, each valid, human submission SHALL be sent as one plain-text email from `formularz@sbmpp.lublin.pl` to `zarzad@sbmpp.lublin.pl`, with Reply-To set to the visitor's email.

#### Scenario: Successful submission
- **WHEN** a visitor submits valid name, email, subject and message
- **THEN** exactly one email arrives at `zarzad@sbmpp.lublin.pl` with the visitor's fields in the body and Reply-To equal to the visitor's email, and the visitor sees the success toast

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

