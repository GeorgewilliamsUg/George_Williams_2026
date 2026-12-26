# Deployment — jojjy.dev

Instructions for an agent (or person) deploying this site. Read all of it before changing anything about deployment.

## TL;DR

- **Host:** GitHub Pages, custom domain `jojjy.dev`.
- **Repo:** `https://github.com/JojjyUg/JojjyDev`, branch `main`.
- **How to deploy:** push (or merge) to `main`. GitHub Actions builds and publishes automatically. There is no manual upload step and no server to log into.
- **Secrets:** none. The repo has no API keys, passwords, `.env` files or deploy tokens. The workflow authenticates with GitHub's built-in OIDC token (`id-token: write`), which GitHub issues per run. Do not add secrets unless a new feature truly needs one.

## What the site is

A static single-page app: React 19 + Vite 6 + Tailwind 4. No backend, no database, no environment variables (`import.meta.env` / `VITE_*` are not used anywhere).

Routes (client-side, handled by `src/context/RouterContext.jsx`):

| Path | Page |
|---|---|
| `/` | Home |
| `/work` | Work |
| `/specs` | Specs |
| `/radar` | Radar |
| `/notes` | Notes |
| anything else | `NotFoundPage` |

Legacy hash links (`#work`, `#specs`, …) are mapped to the paths above.

## Pipeline

Defined in `.github/workflows/deploy.yml` ("Deploy to GitHub Pages").

**Triggers:** every push to `main`, or manually via *Actions → Deploy to GitHub Pages → Run workflow* (`workflow_dispatch`).

**Job `build`** (ubuntu-latest):
1. `actions/checkout@v4`
2. `actions/setup-node@v4` with Node **24** and npm cache
3. `npm ci` (needs `package-lock.json` in sync with `package.json`)
4. `npm run check` = `npm run lint && npm run test && npm run build`
5. `actions/configure-pages@v5`
6. `actions/upload-pages-artifact@v3` uploads `./dist`

**Job `deploy`** (needs `build`): `actions/deploy-pages@v4` to the `github-pages` environment.

Permissions: `contents: read`, `pages: write`, `id-token: write`. Concurrency group `pages` with `cancel-in-progress: false`, so overlapping deploys queue rather than cancel.

**If lint, tests or the build fail, nothing is deployed.** The live site stays on the last good version.

## Build output

`npm run build` runs `vite build`, then copies `dist/index.html` to `dist/404.html`.

That copy is how deep links work on GitHub Pages. Pages has no server-side rewrites, so a request for `/work` serves `404.html`, which is the app, and the client router renders the right page. Side effect: deep links come back with HTTP status 404 even though the page renders. Don't remove the copy step unless you replace it with another SPA fallback.

`vite.config.js` uses `base: "/"` because the site is served from the domain root, not `/JojjyDev/`. Keep it that way while the custom domain is in use.

## Domain and DNS

- `public/CNAME` contains `jojjy.dev`. Vite copies it into `dist/`, and GitHub Pages reads it to bind the custom domain. **Don't delete or change it**, or the domain can come unbound.
- The DNS records live at the domain registrar, not in this repo. If the domain breaks, check *GitHub repo → Settings → Pages* (custom domain and "Enforce HTTPS") and the registrar's DNS. The usual Pages setup is A/AAAA records for the apex pointing at GitHub Pages' IPs. Confirm what is configured rather than assuming.
- `https://jojjy.dev/` is the canonical URL (`index.html` has `<link rel="canonical">`).

## SEO files in `public/` (shipped as-is)

- `robots.txt`: allows everything and points to the sitemap.
- `sitemap.xml`: lists the 5 routes. **When you add or remove a route, update this file and `ROUTE_META` together.** Bump `<lastmod>` on meaningful content changes.
- `googlefb1359b32edecbed.html`: Google Search Console ownership verification file. Don't delete or rename it, or verification is lost.
- `og-image.png`, `favicon.svg`, `favicon/`, `logo-navbar.png`, `BG.webp`, `images/`: static assets.

## Deploying: step by step

```bash
npm ci
npm run check        # must pass locally: same gate as CI
npm run preview      # optional: serve dist/ locally to eyeball it
git add <files>
git commit -m "..."
git push origin main # triggers the deploy
```

Then watch the run:

```bash
gh run list --workflow "Deploy to GitHub Pages" --limit 3
gh run watch         # follow the latest run
```

Verify live (allow a minute or two for the Pages CDN):

```bash
curl -sI https://jojjy.dev/ | head -1
curl -s https://jojjy.dev/ | grep -o "<title>.*</title>"
```

Also open `/work` directly in a browser to confirm the SPA fallback still works.

## Rollback

There is no separate release store. To roll back, revert the bad commit on `main` and push:

```bash
git revert <bad-sha>
git push origin main
```

Or re-run an earlier successful workflow run from the Actions tab, though the next push to `main` will replace it.

## Rules for agents

- Don't commit `dist/` or `node_modules/` (both are gitignored).
- Don't add secrets, tokens or `.env` values to the repo. If a future feature needs one, use *GitHub → Settings → Secrets and variables → Actions* and reference it in the workflow as `${{ secrets.NAME }}`.
- Don't push to `main` without the owner's go-ahead. A push is a production deploy.
- Don't change `public/CNAME`, the Search Console file, `base` in `vite.config.js`, or the `404.html` copy step without a clear reason.
- Run `npm run check` before pushing. It is the same gate CI uses.

## Access the owner holds (not stored anywhere in this repo)

- GitHub account `JojjyUg`: repo admin, Pages settings, Actions.
- Domain registrar account for `jojjy.dev`: DNS.
- Google Search Console property for `jojjy.dev`.

An agent needs no credentials beyond push access to the repo (an authenticated `git` / `gh`). Anything that needs the accounts above has to be done by the owner.
