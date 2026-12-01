## Context

- All 14 routes are static (`next build` is green; Next 15.5, React 18). No server runtime is needed except the contact form's server action.
- The Vercel CLI on this machine is shared by many sessions logged into an unrelated work account. The personal account is authenticated into an isolated global config dir: `~/.config/vercel-cymm`.
- The cooperative's reviewers have no Vercel accounts.

## Goals / Non-Goals

**Goals:**
- A public, shareable staging URL as quickly as possible
- Nothing on staging misleads residents or competes with the live site in search

**Non-Goals:**
- DNS cutover, custom domain, email delivery, Payload CMS, Git-integration auto-deploys (all follow-ups)

## Decisions

1. **Isolated CLI auth, always scoped.** Every Vercel command runs as `vercel -Q ~/.config/vercel-cymm --scope cymmgithubs-projects …`. After `link`, verify `.vercel/project.json` names the right org before any deploy. *Alternative:* a plain `vercel login`. Rejected because it would switch the account under every other session on the machine.
2. **Staging = the Vercel project's production deployment** (`vercel deploy --prod`) on `*.vercel.app`. *Alternative:* preview deployments. Rejected because Hobby protects previews with Vercel Authentication, so reviewers couldn't open them.
3. **Indexing keyed on the production domain, not a manual flag.** In `layout.tsx`: index only when `VERCEL_ENV === "production"` and `VERCEL_PROJECT_PRODUCTION_URL` ends with `sbmpp.lublin.pl`. Otherwise `robots: { index: false, follow: false }`. Both variables are system env vars available at build time, so the static pages get the right meta tag. *Alternative:* a hand-set `SITE_INDEXABLE` env var or hardcoded noindex. Rejected because each needs a step at cutover, and forgetting it in one direction leaks a duplicate site, while forgetting it in the other deindexes the real one.
4. **Contact form fallback: disabled, not failing.** The form renders inside a `<fieldset disabled>`, with a notice above it linking `sekretariat@sbmpp.lublin.pl` and the office phone, both read from `src/lib/data/contact.ts`. The server action returns `{ success: false }` with the same notice, as defence in depth. *Alternatives:* (a) let users type and then show an error, rejected because it wastes the effort of the older residents this site serves most; (b) `mailto:` prefill, rejected because it breaks for webmail users.
5. **Node 24.x pinned** via `engines.node`, matching local v24.13. Vercel's new-project default is Node 26, and Next 15.5 has not been verified there.
6. **`.vercelignore`** lists `sbmpp.lublin.pl/`, `shots/`, `gif-frames/`, `docs/`, `openspec/`, `.playwright-mcp/`, `.worktrees/`. Without it, CLI deploys upload the working tree, including 15 MB of screenshots.

## Risks / Trade-offs

- [`VERCEL_PROJECT_PRODUCTION_URL` might be the vercel.app domain even after the custom domain is added] → The cutover checklist verifies `<meta name="robots">` on the live domain right after DNS switches.
- [The disabled form looks broken to reviewers] → The notice explains it is a temporary state. Wiring real email is a separate change.
- [CLI deploys bypass Git, so the deployed code can drift from committed code] → Deploy only from a clean tree (`git status` empty apart from ignored or untracked reference dirs).

## Migration Plan

Deploy → share URL. Rollback: `vercel rollback` or delete the project. The live Webflow site is not touched.
