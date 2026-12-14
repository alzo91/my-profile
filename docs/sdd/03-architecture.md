# 03 · Architecture

## 1. Stack

| Concern | Choice | Notes |
|---------|--------|-------|
| Framework | Next.js (App Router) + TypeScript (strict) | `output: 'export'` → static files |
| Styling | Tailwind CSS | Tokens from `02-design.md` mapped to CSS variables, Tailwind reads the variables |
| Fonts | Space Grotesk, Inter, JetBrains Mono via `next/font` | Self-hosted at build time, `display: swap`, only needed weights |
| Icons | One outline icon set (e.g. Lucide), tree-shaken | |
| Animations | CSS transitions/keyframes + one small `IntersectionObserver` hook | No animation library in v1 (keeps JS small) |
| Lint/format | ESLint + Prettier | |
| Tests | Vitest + Testing Library (units, i18n key parity) · Playwright (smoke + a11y with axe) | |
| CI/CD | GitHub Actions → GitHub Pages | Lint, typecheck, test, build, Lighthouse CI, deploy |

## 2. Static export constraints (GitHub Pages)

`output: 'export'` does **not** support: middleware/proxy, redirects/rewrites/headers in `next.config`, cookies, server actions, ISR, dynamic routes without `generateStaticParams`, and default image optimization. Consequences for this project:

- **Locale routing** with a `[locale]` segment + `generateStaticParams` returning `pt-br` and `en`.
- **Root `/`**: a static page with a tiny inline script that redirects by `navigator.language` (pt → `/pt-br/`, else `/en/`), plus `<noscript>` links and a `<link rel="canonical">` to `/pt-br/`.
- **Images**: `images.unoptimized: true`; images are pre-sized SVG/WebP/AVIF in `public/`.
- **Theme**: no cookies → `localStorage` + an inline script in `<head>` that sets `data-theme` before paint (prevents flash).
- **Base path**: if the repo is `<user>.github.io`, no `basePath`. Any other repo name requires `basePath: '/<repo>'`. → repo is `alzo91/profile`, so the base path is **`/profile`**. CI derives it from the repo name and sets `NEXT_PUBLIC_BASE_PATH` (empty locally); `next.config.ts` and `src/utils/base-path.ts` read it. Renaming the repo changes the path with no code change. See [`docs/DEPLOY.md`](../DEPLOY.md).
- **Environment**: no `.env` files and no secrets. The only variable is `NEXT_PUBLIC_BASE_PATH` (public by design; `NEXT_PUBLIC_*` values are inlined in the browser bundle, so never use that prefix for a secret). `.env*` stays in `.gitignore`.
- Add an empty `.nojekyll` in the output so the `_next/` folder is served.

## 3. Folder structure

Follows the structure from the prompt, adapted to the App Router (`src/app` instead of `src/pages`) and adding `src/content` for data.

```
portfolio/
├─ docs/sdd/                    ← this spec
├─ public/
│  ├─ resume/alisson-zotarelli-resume-{pt-br,en}.pdf   ← one per locale
│  ├─ og/og-pt-br.png, og-en.png
│  └─ favicon.svg, apple-touch-icon.png
└─ src/
   ├─ app/
   │  ├─ layout.tsx             ← root html shell, fonts, theme pre-paint script
   │  ├─ page.tsx               ← "/" language redirect
   │  ├─ [locale]/
   │  │  ├─ layout.tsx          ← lang attr, metadata, hreflang, header/footer
   │  │  └─ page.tsx            ← single page composed of sections
   │  ├─ sitemap.ts
   │  └─ robots.ts
   ├─ components/
   │  ├─ layout/                ← Header, MobileMenu, Footer, SkipLink, Container
   │  ├─ sections/              ← Hero, About, Numbers, Projects, Experience,
   │  │                            Skills, AiEngineering, Certifications, Contact
   │  ├─ ui/                    ← Button, Chip, Card, SectionHeader, StoreLink,
   │  │                            ThemeToggle, LocaleSwitch, CopyButton, Reveal
   │  └─ illustrations/         ← HeroIllustration (SVG), AiPipeline (SVG)
   ├─ content/                  ← typed data: projects, experience, skills,
   │                               certifications, numbers, profile
   ├─ translations/
   │  ├─ pt-BR.ts               ← UI strings + localized content text
   │  ├─ en-US.ts
   │  └─ index.ts               ← getDictionary(locale), Locale type
   ├─ theme/
   │  ├─ tokens.css             ← CSS variables for dark/light
   │  └─ theme-script.ts        ← pre-paint script source
   └─ utils/
      ├─ cn.ts                  ← class merging
      ├─ i18n.ts                ← locale helpers, path builders
      ├─ seo.ts                 ← metadata + JSON-LD builders
      └─ use-in-view.ts         ← IntersectionObserver hook for reveals
```

## 4. Content model

Content is data, components are presentation (NF-07). Language-neutral facts live in `src/content`; anything a human reads lives in `src/translations` under a key referenced by the content.

**Project**

| Field | Type | Example |
|-------|------|---------|
| `id` | slug | `fieldy` |
| `featured` | boolean | `true` |
| `company` | string | `Fieldy` |
| `period` | `{ start, end? }` (year-month) | `2022-02 → 2025-12` |
| `platforms` | list of `mobile` / `web` / `backend` | `[mobile, web, backend]` |
| `nativeModule` | boolean | `true` (filter "Native modules") |
| `stack` | list of skill ids | `react-native, nestjs, prisma, aws-lambda…` |
| `links` | `{ googlePlay?, appStore?, web? }` | store URLs |
| `distribution` | `stores` / `internal` / `web` | `internal?: true` (no app uses it today; ControlKM is on Google Play) |
| `highlight` | translation key (optional) | `projects.fieldy.highlight` → "10.000+ itens no carrinho" |
| text | translation keys | `name, oneLiner, context, challenge, solution, native, impact` |

**Experience**: `id, company, client?, roleKey, period, mode (onsite/remote/freelance), location, era (early/mobile/fullstack-ai), bulletsKeys[], stack[]`.

**Skill**: `id, label, group (mobile/backend/frontend/cloud/quality/architecture/ai)`. Labels are proper names, not translated.

**Certification**: `titleKey, issuer, year, url`.

**Number**: `value, prefix?, suffix?, labelKey, contextKey` (e.g. `22 dias → 5 min` is a special "before → after" variant).

Type checks guarantee that every translation key referenced by content exists in both dictionaries; a unit test (T-3.3) also checks `pt-BR` and `en-US` have identical key sets.

## 5. i18n

- Locales: `pt-br` (default), `en`. URL segment lowercase; dictionary files `pt-BR.ts` / `en-US.ts`.
- Dictionaries are plain typed objects (no i18n library needed for a static, two-language site). `en-US.ts` is typed against `pt-BR.ts`'s shape so missing keys fail typecheck.
- Dates formatted with `Intl.DateTimeFormat` (`dez/2025` vs `Dec 2025`); numbers with `Intl.NumberFormat` (`200 mil+` vs `200k+` is written explicitly in the dictionary, not computed).
- Locale switch link = same page in other locale + current hash.

## 6. Theme

- `tokens.css` defines variables under `:root[data-theme='dark']` and `:root[data-theme='light']`.
- Pre-paint script order: `localStorage.theme` → `prefers-color-scheme` → `dark`.
- Toggle cycles light ↔ dark and stores the choice; a "system" reset is available in the mobile menu (small text link).
- Tailwind colors reference the variables (`bg-[var(--bg)]` style via theme config), so components never hardcode hex values.

## 7. SEO

- Per-locale `metadata`: title "Alisson Zotarelli · Senior Software Engineer (Mobile · Fullstack · IA)", description, canonical, `alternates.languages`.
- Open Graph and Twitter images per locale (static PNGs).
- JSON-LD `Person`: name, jobTitle, address locality Campinas, `sameAs` LinkedIn, `knowsAbout` (top skills), `knowsLanguage` pt/en. No phone.
- `sitemap.ts` and `robots.ts` exported as static files.

## 8. CI/CD

GitHub Actions workflow on push to `main`:

1. Install (pinned Node LTS, lockfile).
2. Lint · typecheck · unit tests.
3. `next build` (static export to `out/`).
4. Playwright smoke + axe a11y on the built site.
5. Lighthouse CI (assert ≥ 95 perf/a11y/best-practices, 100 SEO) on `/pt-br/` and `/en/`. _(Not in the workflow yet: T-6.3.)_
6. Upload `out/` and deploy to GitHub Pages.

Pull requests run steps 1–5 without deploying.

## 9. Quality gates

- No component imports raw hex colors (lint rule or review checklist).
- No `any`; strict TS.
- Every interactive element reachable by keyboard; tested in Playwright.
- No first-load JS size budget (decision 2026-12-14): Lighthouse ≥ 95 is the gate.
