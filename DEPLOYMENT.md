# Deployment: jojjy.dev

Read this before changing anything about deployment.

- **Host:** GitHub Pages, custom domain `jojjy.dev`.
- **Repo:** https://github.com/GeorgewilliamsUg/George_Williams_2026, branch `main`.
- **How to deploy:** push to `main`. `.github/workflows/deploy.yml` publishes automatically. It can also be run by hand from the Actions tab.
- **Secrets:** none. The workflow uses GitHub's automatic OIDC token.

The site used to be a React app in `JojjyUg/JojjyDev`. That repo no longer serves `jojjy.dev` once the domain has been moved here.

## What gets published

The site is plain HTML, CSS and JavaScript. There is no build, no Node, no lint and no tests.

The workflow copies a fixed list of public files into `dist/` and publishes that. **A new top-level page, file or folder must be added to the "Collect site files" step, or it will not go live.** New files inside `css/`, `js/`, `img/` and `favicon/` are included automatically. If a listed file is missing, the deploy fails and the live site stays as it was.

When you add a page, also add it to `sitemap.xml` and give it canonical and `og:url` tags under `https://jojjy.dev`.

Paths start with `/`, so the site only displays properly at the root of a domain. At `georgewilliamsug.github.io/George_Williams_2026/` it loads without styles. To preview locally, run `python -m http.server` in this folder and open http://localhost:8000.

## Domain and DNS

The custom domain is set in the repo under Settings > Pages. The `CNAME` file alone does not set it for Actions deployments. "Enforce HTTPS" should be on.

DNS is managed at name.com:

| Type | Host | Value |
|---|---|---|
| A | `jojjy.dev` | `185.199.108.153` |
| A | `jojjy.dev` | `185.199.109.153` |
| A | `jojjy.dev` | `185.199.110.153` |
| A | `jojjy.dev` | `185.199.111.153` |
| CNAME | `www.jojjy.dev` | `georgewilliamsug.github.io` |

## Files to keep

- `googlefb1359b32edecbed.html`: Google Search Console verification. Don't rename, edit or delete it.
- `CNAME`, `robots.txt`, `sitemap.xml`
- `404.html`: shown for any address that doesn't exist.

## Check after a deploy

```bash
gh run list --workflow "Deploy to GitHub Pages" --limit 3
curl -sI https://jojjy.dev/ | head -1
curl -sI https://www.jojjy.dev/ | grep -i location
```

## Rollback

```bash
git revert <bad-sha>
git push origin main
```

## Rules for agents

- A push to `main` is a production deploy. Get the owner's go-ahead first.
- Don't add secrets or tokens to the repo. It is public.
