Owner: worker `email` (herdr worktree, branch `change/contact-form-email`). See design.md for file ownership.

## 1. Delivery

- [ ] 1.1 Add `resend`; implement sending in `submitContactForm` per design decisions 1, 2, 5 and 6 (plain text, addressing, limits, CR/LF strip, PII-free error logging)
- [ ] 1.2 Activation flag: `kontakt/page.tsx` passes `active={Boolean(process.env.RESEND_API_KEY)}`; the inactive path keeps today's notice and disabled fieldset; the action returns the inactive error without the key
- [ ] 1.3 Active UI: success and error toasts; the error toast names the email and phone fallback

## 2. Bot protection

- [ ] 2.1 Load the `vercel:botid` skill; confirm Hobby availability; wire `withBotId`, `instrumentation-client.ts` and `checkBotId()` per the skill for Next 15.5. If unavailable on Hobby, stop and report
- [ ] 2.2 Add the visually hidden honeypot field and its silent-success path
- [ ] 2.3 Add `regions: ["fra1"]` to `vercel.json`

## 3. Verify

- [ ] 3.1 `npm run build` passes, both without `RESEND_API_KEY` (form inactive, notice shown) and with it (form active)
- [ ] 3.2 Pure checks of the action's validation paths (oversized field, bad email, honeypot, CR/LF subject) with the Resend client stubbed at the module boundary. These are tests of our logic, not a stand-in for the provider
- [ ] 3.3 **Coordinator-gated.** End-to-end against real Resend. Do NOT send anything until the coordinator confirms, because a test lands in the cooperative's real office inbox and needs the user's approval. Then send one clearly marked test submission and confirm it arrives at sekretariat@ with the correct Reply-To. Prerequisites: a verified domain, and `RESEND_API_KEY` in Vercel (pull with `vercel -Q ~/.config/vercel-cymm --scope cymmgithubs-projects env pull` after copying `.vercel/` from the main checkout). If they aren't ready, stop and report
- [ ] 3.4 Commit on the change branch and report to the coordinator. Do not merge, push or deploy
