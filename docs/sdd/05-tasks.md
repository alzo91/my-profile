# 05 · Tasks

Phases are ordered; tasks inside a phase can run in parallel unless noted. Each task lists the requirements it satisfies.

> Status is tracked in `tasks.json` (edited directly); it is the source of truth. The checkboxes below mirror it (`done` = ticked) and are updated in the same PR.

## Phase 0 · Before coding (owner: Alisson)

- [x] T-0.1 Answer open items in `README.md` (GitHub username, LinkedIn URL, RAG wording, 8+ vs 9+).
- [x] T-0.2 Copy the resume PDF to `public/resume/` (phone allowed in the PDF). → R-12
- [x] T-0.3 (at launch) Create the GitHub repository (`alzo91/profile`, served at `/profile`) and enable Pages with "GitHub Actions" as source. → NF-06

## Phase 1 · Foundation

- [x] T-1.1 Scaffold Next.js (App Router, TS strict, Tailwind, ESLint, Prettier) with the folder structure from `03-architecture.md` §3.
- [x] T-1.2 Static export config (`output: 'export'`, unoptimized images, `.nojekyll`, basePath if needed). → NF-06
- [x] T-1.3 CI workflow: lint, typecheck, test, build, deploy to Pages. Deploy an empty "hello" page to prove the pipeline. → NF-06
- [x] T-1.4 Fonts via `next/font` (Space Grotesk, Inter, JetBrains Mono). → NF-01

## Phase 2 · Design system

- [x] T-2.1 `tokens.css` for dark and light; verify every text/background pair for WCAG AA. → R-03 AC4
- [x] T-2.2 Theme pre-paint script + `ThemeToggle` (system → dark fallback, persisted). → R-03
- [x] T-2.3 UI primitives: Container, SectionHeader, Button, Chip, Card, StoreLink, CopyButton, Reveal (in-view hook). → NF-02, NF-04
- [x] T-2.4 Dot-grid background and dashed connector as reusable styles.

## Phase 3 · i18n and content

- [x] T-3.1 `[locale]` routing, `generateStaticParams`, root `/` language redirect with `<noscript>` fallback. → R-02 AC1
- [x] T-3.2 Dictionaries `pt-BR.ts` / `en-US.ts` with all copy from `04-content.md`. → R-02 AC3
- [x] T-3.3 Content data files (projects, experience, skills, certifications, numbers) + key-parity unit test. → NF-07
- [x] T-3.4 `LocaleSwitch` preserving hash; `lang` and `hreflang`. → R-02 AC2, AC4

## Phase 4 · Layout and sections

- [x] T-4.1 Header (sticky, scroll state, active section), MobileMenu, Footer, SkipLink. → R-01, R-13
- [x] T-4.2 Hero + HeroIllustration SVG (desktop full, mobile compact). → R-04
- [x] T-4.3 About. → R-05
- [x] T-4.4 Numbers with count-up. → R-06
- [x] T-4.5 Projects: featured + grid, expand in place, filters. → R-07
- [x] T-4.6 Experience timeline with eras and collapsed early career. → R-08
- [x] T-4.7 Skills groups. → R-09
- [x] T-4.8 AI in engineering + AiPipeline SVG. → R-10
- [x] T-4.9 Certifications. → R-11
- [x] T-4.10 Contact with copy-e-mail. → R-12
- [x] T-4.11 Spec Driven Development block in AI in engineering (first of 5 blocks). → R-10
- [ ] T-4.12 Project card: Connectacidade (freelance). → R-07
- [ ] T-4.13 Project card: Untapped Solution app. → R-07

## Phase 5 · Motion polish

- [x] T-5.1 Section reveals and staggers per `02-design.md` §4.
- [x] T-5.2 Hero line flow, AI core pulse, pipeline dash travel.
- [ ] T-5.3 Reduced-motion audit: everything static with `prefers-reduced-motion`. → NF-04

## Phase 6 · SEO, quality, launch

- [x] T-6.1 Metadata per locale, OG images, JSON-LD Person, sitemap, robots. → NF-03
- [x] T-6.2 Playwright smoke (both locales, both themes, menu, filters, expand) + axe. → NF-02
- [ ] T-6.3 Lighthouse CI budgets in the workflow. → NF-01, NF-02, NF-03
- [ ] T-6.4 Responsive pass at 360 / 390 / 768 / 1024 / 1280 / 1440. → NF-05
- [ ] T-6.5 Content review by Alisson (PT and EN), then launch and add the URL to LinkedIn.
- [x] T-6.6 Rename the repository to `profile` (site at `/profile`). → NF-06
- [ ] T-6.7 Remove confidential data from the public repo and the résumé PDF. → NF-08

## v2 candidates (not planned)

- Custom domain (e.g. `alissonzotarelli.dev`).
- Project detail pages (`/[locale]/projects/[slug]`) with screenshots, if authorized.
- GitHub repositories / side projects section.
- ~~EN resume PDF.~~ Done 2026-12-14: one PDF per locale.
- Cookie-less analytics (e.g. GoatCounter or Plausible).
- Blog / technical notes.
