# ShopFlow QA Sandbox

A fictional, browser-only React/TypeScript/Vite shop for evaluating autonomous QA tools. No real payment, email, SMS, database, server security or customer information. Use only fictional input. Authentication and permissions are simulations, not security boundaries; localStorage can be edited by anyone with browser access. Demo passwords are public fixtures, not secrets.

## Demo accounts

| Role | Username | Password |
|---|---|---|
| Customer | customer | demo123 |
| Administrator | admin | admin123 |

## Setup and checks

Requires Node 22 and npm. The initial source handoff was generated offline: **the lockfile is not present**. On an internet-connected machine, run `npm install --package-lock-only`, review and commit `package-lock.json`, then run:

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install --with-deps chromium
npm run test:e2e
```

Vite serves the app under `/shopflow-qa-sandbox/`; hash routes work on Pages. The footer reset button restores all 12 products and clears orders, cart, discount and login. Browser state is local to that browser/origin. Sign in as customer for checkout; admin manages shared inventory and order status.

## Publish

Only use the approved personal public repository `ahsanbaseer/shopflow-qa-sandbox`. Never use an existing company repository. With authenticated GitHub CLI, after successful local checks and committing the lockfile, create the empty remote (`gh repo create ahsanbaseer/shopflow-qa-sandbox --public`), set `git remote add origin https://github.com/ahsanbaseer/shopflow-qa-sandbox.git`, and enable Pages in Settings > Pages > Source > GitHub Actions before pushing `git push -u origin main`. If necessary rerun the deployment after enabling Pages. Check both workflows and visit `https://ahsanbaseer.github.io/shopflow-qa-sandbox/`. Only after verifying the published critical journeys, tag the validated main commit with `git tag -a v1.0 -m "Validated ShopFlow baseline"` and `git push origin v1.0`. Do not tag an unverified baseline.

## Future experiments

`git switch main; git pull; git switch -c experiment/<name>`; make one approved change; run checks; commit and push branch; `gh pr create --base main`. Inspect QA Checks and Ship comments/statuses; do not merge without explicit approval or repair intentional experiment defects. Only main deploys. See docs/ for rules and architecture.
