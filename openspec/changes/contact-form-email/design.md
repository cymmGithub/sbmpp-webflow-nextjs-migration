## Context

- Next 15.5 App Router, fully static. `/kontakt` is static; `submitContactForm` is the only server-side code.
- Current form (from the archived `deploy-vercel-staging` change): a `<fieldset disabled>` with a notice. The server action validates the input, then returns `success: false`.
- DNS for `sbmpp.lublin.pl` is at dapaco.pl. Mail is hosted by `mail.dapaco.pl`. The root SPF is `v=spf1 a mx ip4:192.168.1.100 ~all` and there is no DMARC. Resend's records go on `resend._domainkey` and `send.`, so the root records are untouched.
- The user owns the Resend account and adds the DNS records and the API key. The worker never handles the secret value.

## Goals / Non-Goals

**Goals:** reliable delivery to the sekretariat, no false success, no spam relay, residents' data processed in the EU.
**Non-Goals:**
- RODO information clause or privacy policy: the cooperative must supply the wording. Live has neither; this is tracked as an open question.
- Email templates or HTML email
- Storing submissions
- An auto-reply to the resident

## Decisions

1. **Resend SDK (`resend` npm), plain-text body only.** Plain text means user input can't inject HTML. Strip CR/LF from the subject, which is built from `temat`: `Formularz kontaktowy: <temat>`. *Alternative:* a React Email template. Rejected because a contact relay doesn't need it.
2. **Addressing:** From `Formularz SBMPP <formularz@sbmpp.lublin.pl>`, To `sekretariat@sbmpp.lublin.pl`, Reply-To the resident's validated email. Never put the resident's address in From: it would fail DMARC alignment and look like spoofing.
3. **Activation by configuration.** `kontakt/page.tsx` (a server component) reads `Boolean(process.env.RESEND_API_KEY)` at build time and passes `active` to `ContactForm`.
   - Inactive: render today's notice and disabled fieldset.
   - The server action also returns the inactive error when the key is missing.
   - Setting the env var needs a redeploy anyway, so build-time evaluation is enough.
4. **Bot protection.** Use Vercel BotID (load the `vercel:botid` skill and follow it for Next 15.5: `withBotId` in `next.config.ts`, `initBotId` in `instrumentation-client.ts` protecting the server action's POST, `checkBotId()` first in the action).
   - Also add a visually hidden honeypot input (`aria-hidden`, `tabindex=-1`, `autocomplete=off`). If it's filled, return `success: true` **without sending**. That's the one place a fake success is acceptable, because the recipient is a bot.
   - Check BotID's plan availability on Hobby. If its basic mode is unavailable, stop and report rather than shipping honeypot-only silently.
5. **Server-side limits** mirror the inputs: 256 characters per field and 5,000 for the message. Validate the email format before sending.
6. **Errors.** On a Resend `error` or exception, return `success: false`. The toast shows the email and phone fallback. Log only the error code and message, never the submission body or the resident's email.
7. **`regions: ["fra1"]` in `vercel.json`.** This keeps function execution in the EU, next to the Resend eu-west-1 region.

## Risks / Trade-offs

- [`mail.dapaco.pl` may treat mail "from" its own domain arriving from Amazon SES IPs as spoofed] → DKIM `d=sbmpp.lublin.pl` plus SPF pass on `send.` should satisfy it. Verify with a real end-to-end send, and check the spam folder.
- [The key is set before the domain is verified] → sends fail and the visitor sees the error fallback, never a false success. Tell the user to set the key after Resend shows the domain as Verified.
- [Free plan limit of 100/day] → far above expected volume. A spam burst is capped by BotID and the honeypot.
- [The Resend account is in the user's name, not the cooperative's] → noted for handover; Resend teams support inviting members.

## Open Questions

- RODO information clause and privacy policy text, from the cooperative.

## File ownership

May edit: `src/app/kontakt/actions.ts`, `src/app/kontakt/page.tsx` (only the `ContactForm` usage), `src/components/ui/ContactForm.*`, `next.config.ts` (wrapper only, keep the `images` config), new `instrumentation-client.ts`, `vercel.json`, `package.json`, `package-lock.json`.
Must not edit: anything else.
