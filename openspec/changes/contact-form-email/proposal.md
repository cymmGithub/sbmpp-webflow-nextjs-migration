## Why

The staging contact form is deliberately inactive: the only alternative was a form that reported unsent messages as sent. Residents need a working form. The user chose Resend, on a direct Free account (3,000 emails/month, 100/day), to deliver submissions to `sekretariat@sbmpp.lublin.pl`.

## What Changes

- Send each valid submission as a plain-text email via Resend:
  - From: `formularz@sbmpp.lublin.pl` (domain verified in Resend, region eu-west-1)
  - To: `sekretariat@sbmpp.lublin.pl`
  - Reply-To: the resident's address
- The form becomes active only when `RESEND_API_KEY` is present at build time. Without it, the current inactive notice stays, so code can ship before the domain is verified.
- Bot protection: Vercel BotID on the server action, a hidden honeypot field, and server-side length limits mirroring the inputs' `maxLength`.
- Success is reported only after Resend accepts the message. On any failure the visitor sees an error with the email and phone fallback.
- No automatic reply to the resident's address.
- Run the server action in `fra1` (Frankfurt) instead of the default `iad1`.

## Capabilities

### New Capabilities
<!-- none -->

### Modified Capabilities
- `contact-form`: from "inactive while no delivery is wired" to "delivers via email when configured, never reports false success, rejects bots"

## Impact

- `src/app/kontakt/actions.ts`, `src/app/kontakt/page.tsx` (passes the active flag), `src/components/ui/ContactForm.tsx`, `src/components/ui/ContactForm.module.css`
- `next.config.ts` (BotID wrapper), new `instrumentation-client.ts` (BotID client init), `vercel.json` (`regions`)
- `package.json`: `resend`, `botid`
- External: Resend account (user-owned), DNS records on `resend._domainkey` and `send` at dapaco.pl (user adds), Vercel env `RESEND_API_KEY` (production)
