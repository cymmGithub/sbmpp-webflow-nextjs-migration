Owner: coordinator session (needs the user's isolated Vercel login).
Files owned: `src/app/layout.tsx`, `src/components/ui/ContactForm.tsx`, `src/components/ui/ContactForm.module.css`, `src/app/kontakt/actions.ts`, `package.json`, `.vercelignore`.

## 1. Make staging safe to share

- [ ] 1.1 Add robots metadata to `src/app/layout.tsx` keyed on `VERCEL_ENV` and `VERCEL_PROJECT_PRODUCTION_URL` (design decision 3)
- [ ] 1.2 Disable the contact form with an explanatory notice (email and phone from `contact.ts`) and make `submitContactForm` return `success: false`
- [ ] 1.3 Add `engines.node: "24.x"` to `package.json`
- [ ] 1.4 Add `.vercelignore` (design decision 6)
- [ ] 1.5 `npm run build` passes; local `/kontakt` shows the disabled form and notice; local HTML has the noindex meta

## 2. Deploy

- [ ] 2.1 User completes `vercel login --global-config ~/.config/vercel-cymm`; verify with `vercel -Q ~/.config/vercel-cymm teams ls` that `cymmgithubs-projects` is listed
- [ ] 2.2 `vercel -Q ~/.config/vercel-cymm --scope cymmgithubs-projects link --project sbmpp`; confirm `.vercel/project.json` org matches
- [ ] 2.3 Commit 1.x, then `vercel … deploy --prod` from a clean tree
- [ ] 2.4 Verify: every route returns 200 unauthenticated, robots meta is noindex, the hero video and documents download, and the contact notice renders
- [ ] 2.5 Share the staging URL with the user

## 3. Redeploy as workstreams land

- [ ] 3.1 After merging `blog-image-quality` and `sync-live-content`: build, redeploy, re-verify 2.4
