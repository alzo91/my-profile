# Portfolio · Spec Driven Development (SDD)

This folder is the source of truth for building the portfolio. Code follows the spec, not the other way around: if something needs to change, update the spec first, then implement.

| # | Document | Answers |
|---|----------|---------|
| 1 | [01-requirements.md](01-requirements.md) | **What** we build and how we know it's done (requirements + acceptance criteria) |
| 2 | [02-design.md](02-design.md) | **How it looks and moves**: layout, wireframes, visual system, motion, themes |
| 3 | [03-architecture.md](03-architecture.md) | **How it's built**: Next.js structure, i18n, theme, content model, deploy |
| 4 | [04-content.md](04-content.md) | **What it says**: every section's content, project cards, PT-BR / EN rules |
| 5 | [05-tasks.md](05-tasks.md) | **In what order**: implementation phases and tasks, each traced to requirements |
| — | [PROGRESS.md](PROGRESS.md) | **Where we are**: what's done, next steps, open questions (read first when resuming) |

## Task board

Task status lives in [`tasks.json`](tasks.json) (versioned with the repo). Edit `status` (`pending` · `doing` · `done`), `updatedAt` and `finishedAt` directly; the local board tool was dropped.

- Every task has `createdAt`, `updatedAt` and `finishedAt` (set when moved to done), and a required **story**: what the task solves.
- `05-tasks.md` is the plan overview; `tasks.json` is the source of truth for status.

## Workflow

1. Pick the next task in `tasks.json` and set it to `doing`.
2. Read its story and the requirements (`R-xx`) it references.
3. Implement; check the acceptance criteria.
4. Set it to `done`. If the implementation revealed a spec gap, fix the spec in the same PR.

## Decision log

| Date | Decision | Why |
|------|----------|-----|
| 2026-12-12 | Host on **GitHub Pages** at `alzo91.github.io` (no custom domain for now) | Free, simple, matches the original idea. Replaces Vercel from CLAUDE.md. |
| 2026-12-12 | **Next.js App Router** with `output: 'export'` (static site) | Current standard; GitHub Pages only serves static files. |
| 2026-12-12 | Casas Bahia Pay: publish **only "200 mil+ cartões virtuais emitidos"** | NDA caution; same level as the PDF resume headline. No money values. |
| 2026-12-12 | Theme: **follow the system, dark fallback**, toggle in header | Dark is the brand; respect visitor preference. |
| 2026-12-12 | Offer the **PDF resume for download as is (phone included)** | Alisson is fine with the phone in the PDF. The site pages themselves still show no phone. |
| 2026-12-12 | **No GitHub project cards** for now | No public repos yet; section designed so it can be added later. |
| 2026-12-12 | No company logos and no app icons; names only | Content rule in CLAUDE.md (no authorization). |

| 2026-12-12 | GitHub user **alzo91** → repo `alzo91.github.io`, no `basePath` | User site repo is served at the root. |
| 2026-12-12 | LinkedIn `https://www.linkedin.com/in/alisson-zotarelli` confirmed | |
| 2026-12-12 | Say **"pipeline com LLM (n8n + Ollama)"**, not RAG | The flow has no retrieval step. |
| 2026-12-12 | Keep **"8+ anos em mobile"** | Mobile (React Native) since 2018. |
| 2026-12-12 | Repo creation and Pages setup (T-0.3) done **at the end** | Start coding now; CI workflow is written but first deploy waits for the repo. |
| 2026-12-13 | Numbers: drop Casas Bahia Pay; add **5+ apps nas lojas** and **2+ integrações com Native Modules** (5 stats) | Alisson's request; app names stay internal. |
| 2026-12-12 | Local task-board tool dropped | Status edited directly in `tasks.json`. |
| 2026-12-13 | Repo is **`alzo91/my-profile`** (not `alzo91.github.io`); base path `/my-profile`, derived from the repo name in CI | Supersedes the 2026-12-12 "no `basePath`" row. Renaming to `profile` gives `/profile` with no code change. |
| 2026-12-13 | Flow: branch + PR; merge when CI (lint, typecheck, unit, build, e2e) is green; `main` deploys | `main` is production. |
| 2026-12-14 | No `.env` / no secrets; `NEXT_PUBLIC_BASE_PATH` is the only env var | Static site with no backend. Security check before publishing. |
| 2026-12-14 | `05-tasks.md` checkboxes mirror `tasks.json` | Avoids the two files contradicting each other. |
| 2026-12-14 | **No separate JS size budget**; Lighthouse ≥ 95 is the gate (NF-01) | Alisson ran Lighthouse and the scores are good; the framework alone exceeds 120 KB. |
| 2026-12-14 | **Spec Driven Development** block added first in section 07 (5 blocks, 3 + 2); SDD also in Skills › Arquitetura | Used ~1 year at Casas Bahia Pay (Invillia) and in personal projects (ShareThis, this site). |
| 2026-12-14 | Keep **"8+ anos em mobile"** and the Ineltec era from 2017 | Mobile studies from mid-2017; first professional app released in 2018. |
| 2026-12-14 | **ControlKM** is on Google Play (not internal); no project uses the "Uso interno" tag now | Store link provided by Alisson. |
| 2026-12-14 | Casas Bahia Pay wording: **"+200 mil usuários com cartão virtual emitido pelo app"** | Supersedes "200 mil+ cartões virtuais emitidos". |
| 2026-12-14 | **Connectacidade** and the **Untapped Solution** app get project cards (T-4.12, T-4.13) | Supersedes "app names stay internal". |
| 2026-12-14 | Repo renamed **`my-profile` → `profile`**; site at `https://alzo91.github.io/profile/` | Shorter URL for LinkedIn. Base path followed with no code change; old `/my-profile/` links break (Pages does not redirect). |
| 2026-12-14 | **Résumé per locale**: PT-BR PDF on `/pt-br/`, EN PDF on `/en/` (phone included) | Alisson provided both; supersedes the single PT-BR PDF. Old PDF (with NDA values) removed from the site. |
| 2026-12-14 | English **advanced (C1)**; LinkedIn **`https://www.linkedin.com/in/alisson-zotarelli-72188456`** | Alisson's correction; matches the new résumés. Supersedes the 2026-12-12 LinkedIn row and "intermediário". |
| 2026-12-14 | Repo is public: confidential notes go in **`CLAUDE.local.md`** (git-ignored), never in tracked files | Casas Bahia Pay money values were found in `CLAUDE.md` and in the résumé PDF (T-6.7). |

## Open items

See [PROGRESS.md](PROGRESS.md#open-questions-for-alisson).
