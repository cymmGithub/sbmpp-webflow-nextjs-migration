Owner: worker `email` (herdr worktree, branch `change/contact-form-email`). See design.md for file ownership.

## 1. Delivery

- [x] 1.1 Add `resend`; implement sending in `submitContactForm` per design decisions 1, 2, 5 and 6 (plain text, addressing, limits, CR/LF strip, PII-free error logging)
- [x] 1.2 Activation flag: `kontakt/page.tsx` passes `active={Boolean(process.env.RESEND_API_KEY)}`; the inactive path keeps today's notice and disabled fieldset; the action returns the inactive error without the key
- [x] 1.3 Active UI: success and error toasts; the error toast names the email and phone fallback

## 2. Bot protection

- [x] 2.1 Load the `vercel:botid` skill; confirm Hobby availability; wire `withBotId`, `instrumentation-client.ts` and `checkBotId()` per the skill for Next 15.5. If unavailable on Hobby, stop and report
  - Done, with one deviation from design decision 4: no `withBotId` wrapper. The skill, the installed `botid@1.5.14` README and Vercel's get-started page all say it is unnecessary (BotID routes are automatic), so `next.config.ts` is unchanged. Basic is free on all plans, including Hobby. `checkBotId()` runs after the no-key check, so unconfigured direct calls get the inactive notice as the spec requires. Client init lives in `src/instrumentation-client.ts`, protecting `POST /kontakt`. Real detection can only be verified on a Vercel deployment.
- [x] 2.2 Add the visually hidden honeypot field and its silent-success path
- [x] 2.3 Add `regions: ["fra1"]` to `vercel.json`

## 3. Verify

- [x] 3.1 `npm run build` passes, both without `RESEND_API_KEY` (form inactive, notice shown) and with it (form active)
- [x] 3.2 Pure checks of the action's validation paths (oversized field, bad email, honeypot, CR/LF subject) with the Resend client stubbed at the module boundary. These are tests of our logic, not a stand-in for the provider
  - 13 checks with `node:test` module mocks, kept in the worker's scratchpad rather than the repo (file ownership has no slot for tests or a test runner).
- [ ] 3.3 **Coordinator-gated.** End-to-end against real Resend. Do NOT send anything until the coordinator confirms, because a test lands in the cooperative's real office inbox and needs the user's approval. Then send one clearly marked test submission and confirm it arrives at zarzad@ with the correct Reply-To. Prerequisites: a verified domain, and `RESEND_API_KEY` in Vercel (pull with `vercel -Q ~/.config/vercel-cymm --scope cymmgithubs-projects env pull` after copying `.vercel/` from the main checkout). If they aren't ready, stop and report
  - 2026-12-01: the user approved ONE test send on the deployed staging site (run by the coordinator, not locally, so BotID is exercised). Content as proposed by the worker; Reply-To is the user's account email; someone at the cooperative confirms arrival in sekretariat@ (inbox or spam, Reply-To). Deploy check (a) passed: the BotID c.js returns 200 without withBotId. Still pending: Resend domain Verified, RESEND_API_KEY in Production, then redeploy, (b) OIDC, (c) real submit.
  - 2026-12-29: the domain is verified and the key is set. A real message through a private test deployment arrived in a test inbox. After that the public form went live, and the recipient changed to zarzad@.
  - 2026-12-30: archived with this task open, because `ui-redesign` changes the same requirements. Nobody confirmed yet that a message arrived at zarzad@. This stays a check after the release of `ui-redesign`.
- [x] 3.4 Commit on the change branch and report to the coordinator. Do not merge, push or deploy
