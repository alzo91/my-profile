# Deploy

How the site gets from a commit to **https://alzo91.github.io/profile/**.

## Summary

| What               | How                                                                     |
| ------------------ | ----------------------------------------------------------------------- |
| Hosting            | GitHub Pages, repo `alzo91/profile`, Source: **GitHub Actions**      |
| Production branch  | `main`. Every push/merge to `main` deploys                              |
| Build              | Next.js static export (`output: "export"`) → `out/`                     |
| Workflow           | `.github/workflows/deploy.yml` ("CI and deploy")                        |
| URL path           | `/profile/`, taken from the repo name (see [Base path](#base-path)) |
| Server/backend     | None. Plain HTML, CSS, JS and files                                     |

## Flow

```
feature branch ──push──▶ PR ──▶ CI (build job) ──green──▶ merge to main ──▶ CI again + deploy job ──▶ live
```

1. Work on a branch (`feat/…`, `fix/…`, `docs/…`) and open a PR against `main`.
2. The **build** job runs on the PR. Nothing is published.
3. When it passes, the PR is merged (squash).
4. The push to `main` runs **build** again, uploads `out/` as the Pages artifact, and the **deploy** job publishes it. It takes about 2 minutes from merge to live.

Never push straight to `main`: everything on `main` goes to production.

## The `build` job

Runs in this order; any failing step stops the run and nothing is deployed.

| Step                        | Command                                         | Checks                                                                   |
| --------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------ |
| Base path                   | from `github.event.repository.name`             | sets `NEXT_PUBLIC_BASE_PATH` (`/profile`)                             |
| Install                     | `npm ci`                                        | lockfile is the source of truth                                          |
| Lint                        | `npm run lint`                                  | ESLint                                                                   |
| Typecheck                   | `npm run typecheck`                             | `next typegen` (route types) then `tsc --noEmit`                         |
| Unit tests                  | `npm test`                                      | Vitest, run **without** base path (`vitest.config.mts` sets it empty)    |
| Build                       | `npm run build`                                 | static export in `out/`, with the base path                              |
| E2E                         | `npx playwright install --with-deps chromium` then `npm run e2e` | Playwright + axe against `out/`, served under the base path |
| Traces (only on failure)    | upload `test-results/`                          | download from the run page → `npx playwright show-trace <zip>`           |
| Upload site (`main` only)   | `actions/upload-pages-artifact` with `out/`     |                                                                          |

The **deploy** job runs only for `main` (not for PRs) and uses `actions/deploy-pages`. It shows the live URL in the run summary, in the `github-pages` environment.

## Base path

GitHub Pages serves a repo named `<user>.github.io` at the domain root, and **any other repo under `/<repo-name>/`**. So `alzo91/profile` lives at `alzo91.github.io/profile/`.

- The workflow derives the path from the repo name: `profile` → `/profile`, `alzo91.github.io` → empty. (The repo was `my-profile` until 2026-12-14; the old `/my-profile/` URL no longer works.)
- `next.config.ts` reads `NEXT_PUBLIC_BASE_PATH` into Next's `basePath`. Locally it is empty, so `npm run dev` works at `http://localhost:3000/pt-br/`.
- `next/link` and `next/font` add the base path on their own. Everything else uses `src/utils/base-path.ts`:
  - `withBase("/resume/…pdf")` for raw `<a>` links and files in `public/`;
  - `localeHref(locale)` for raw links to `/pt-br/` and `/en/` (locale switch, `/` redirect script);
  - `profile.siteUrl` already includes it, so canonical, hreflang, Open Graph, sitemap and robots URLs are absolute and correct.
- **Rule:** never write a root-absolute path (`"/something"`) in a raw `<a>`, `<img>`, script or metadata. Use `withBase` / `localeHref` / `profile.siteUrl`.

**Renaming the repo** (e.g. to `profile`): rename it in Settings → General, then update the remote (`git remote set-url origin https://github.com/alzo91/profile.git`) and merge anything to `main` (or run the workflow by hand). The next deploy uses `/profile/` with no code change. GitHub redirects the old repo URL, but **not** the old Pages URL, so update LinkedIn.

## Run it locally like CI

```bash
npm ci
npm run lint && npm run typecheck && npm test
NEXT_PUBLIC_BASE_PATH=/profile npm run build
NEXT_PUBLIC_BASE_PATH=/profile npm run e2e     # serves out/ at http://localhost:4173/profile/
```

Without the variable, `npm run build` + `npm run preview` serve the site at the root (`http://localhost:4173/pt-br/`).

## Deploy by hand / roll back

- **Re-deploy the current `main`:** Actions → "CI and deploy" → **Run workflow** on `main` (`workflow_dispatch`), or `gh workflow run "CI and deploy" --ref main`.
- **Roll back:** revert the bad commit on a branch (`git revert <sha>`), open a PR, merge. The previous content goes live after CI.
- **Check status:** `gh run list -b main -L 3`, and `curl -I https://alzo91.github.io/profile/pt-br/`.

## Things to know

- First enabled on 2026-12-13 (Settings → Pages → Source: GitHub Actions). If Pages is ever switched off, the deploy job fails with a 404 from `deploy-pages`.
- `public/.nojekyll` stops Pages from running Jekyll (which would hide `_next/`).
- `out/404.html` (from `global-not-found`) is used by Pages for unknown paths under `/profile/`.
- `robots.txt` is published at `/profile/robots.txt`, but crawlers only read it at the domain root, so it has no effect on a project site. Submit `https://alzo91.github.io/profile/sitemap.xml` in Google Search Console instead.
- `concurrency` cancels an older run on the same ref when a newer one starts, so only the latest `main` gets deployed.
- Open Graph images in `public/og/` are committed files, not built in CI. Regenerate with `npm run og` when the hero changes.
