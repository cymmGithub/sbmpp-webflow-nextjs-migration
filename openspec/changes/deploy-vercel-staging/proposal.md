## Why

The Next.js rebuild of sbmpp.lublin.pl is close to parity with the live Webflow site but only runs locally. The cooperative needs a shareable staging URL to review it, and it has to be safe to share publicly: right now the contact form tells residents their message was sent while discarding it, and nothing stops search engines from indexing a duplicate of the live site.

## What Changes

- Deploy the site to the `cymmgithubs-projects` Vercel scope as project `sbmpp`, using the Vercel project's production deployment (public `*.vercel.app` URL). Preview deployments on Hobby sit behind Vercel Authentication, which reviewers outside Vercel can't pass.
- Mark every page `noindex, nofollow` unless the deployment's production domain is `sbmpp.lublin.pl`. Indexing turns on by itself at DNS cutover, with no code change.
- Replace the contact form's fake success with an honest fallback: the form is visibly inactive and points to the cooperative's real email and phone. The server action rejects submissions.
- Pin the Node.js major version to match local development (24.x).
- Add a `.vercelignore` so local-only material (Webflow mirror, screenshots, OpenSpec, docs) is never uploaded by CLI deploys.

## Capabilities

### New Capabilities
- `staging-deployment`: how the site is hosted on Vercel, and its indexing behaviour before and after domain cutover.
- `contact-form`: the contact form's behaviour while no email delivery is wired.

### Modified Capabilities
<!-- none: openspec/specs/ is empty -->

## Impact

- `src/app/layout.tsx` (robots metadata)
- `src/components/ui/ContactForm.tsx`, `src/components/ui/ContactForm.module.css`, `src/app/kontakt/actions.ts`
- `package.json` (`engines.node`)
- New: `.vercelignore`, `.vercel/` (local link, gitignored)
- External: new Vercel project `sbmpp` in scope `cymmgithubs-projects`. No DNS changes; the live Webflow site is untouched.
