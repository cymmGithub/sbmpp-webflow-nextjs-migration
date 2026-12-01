# staging-deployment Specification

## Purpose
TBD - created by archiving change deploy-vercel-staging. Update Purpose after archive.
## Requirements
### Requirement: Site is deployed to the personal Vercel scope
The site SHALL be deployed as Vercel project `sbmpp` in scope `cymmgithubs-projects`. Deployments SHALL NOT be created in any other scope.

#### Scenario: Link targets the right scope
- **WHEN** the project is linked
- **THEN** `.vercel/project.json` contains the org ID of `cymmgithubs-projects`, and no project named `sbmpp` exists in any other scope as a result of this change

#### Scenario: Staging URL is publicly reachable
- **WHEN** an unauthenticated visitor opens the staging production URL
- **THEN** every route returns HTTP 200 without a Vercel login wall

### Requirement: Staging is not indexable
Pages SHALL carry `noindex, nofollow` robots meta unless the deployment is production and its production domain is `sbmpp.lublin.pl`.

#### Scenario: Staging deployment
- **WHEN** any route is served from the `*.vercel.app` staging URL
- **THEN** the HTML contains `<meta name="robots" content="noindex, nofollow">`

#### Scenario: After domain cutover
- **WHEN** the project's production domain is `sbmpp.lublin.pl` and a production build runs
- **THEN** no robots meta with `noindex` is emitted

### Requirement: Local-only material is never uploaded
CLI deployments SHALL exclude the Webflow mirror, screenshots, OpenSpec files, docs and worktrees.

#### Scenario: Deploy upload contents
- **WHEN** `vercel deploy` runs from the repo root
- **THEN** none of `sbmpp.lublin.pl/`, `shots/`, `openspec/`, `docs/`, `.worktrees/` are present in the deployment's source files

