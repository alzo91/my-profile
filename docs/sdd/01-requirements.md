# 01 · Requirements

## 1. Goal

A personal portfolio that makes a recruiter or tech lead understand, **in under 10 seconds**, that Alisson is:

1. A **senior mobile engineer** (React Native and Flutter), from code to the stores.
2. A **real fullstack engineer** (Node.js/NestJS, Next.js, AWS).
3. An engineer who **applies AI to engineering** (Claude Code, Copilot, MCP, n8n, local LLMs).

Target roles: Senior Software Engineer / Senior Mobile Engineer, Brazil and international remote.

## 2. Audiences

| Persona | Wants | Time on site |
|---------|-------|--------------|
| Recruiter (BR or abroad) | Title, seniority, location, language, how to contact | 10–30 s |
| Tech lead / hiring manager | Real apps in the stores, hard problems solved, stack depth | 1–3 min |
| Peer engineer | How he works, AI workflow, architecture knowledge | 2–5 min |

## 3. Principles

- **Clear first, beautiful second.** Every visual choice must help reading.
- **Proof over claims.** Store links, numbers, concrete problems.
- **Short texts** following *action + technology + impact*.
- **Light motion.** Transitions guide the eye; nothing blocks content.
- **No invented data.** Only what is in CLAUDE.md, the PDF, or the decision log.

## 4. Functional requirements

Each requirement has acceptance criteria (AC). A task is done when its ACs pass.

### R-01 · Single page with anchor navigation
- AC1: Sections in this order: Hero, About, Numbers, Projects, Experience, Skills, AI in engineering, Certifications, Contact.
- AC2: Sticky header with links to each section; the active section is highlighted while scrolling.
- AC3: On mobile (< 768 px) the nav becomes a menu button that opens a full-screen sheet; it closes on link click and on `Esc`.
- AC4: Smooth scroll to anchors (disabled with `prefers-reduced-motion`).

### R-02 · Internationalization (PT-BR default, EN)
- AC1: Routes `/pt-br/` and `/en/`. Root `/` sends the visitor to `/en/` when the browser language is not Portuguese, otherwise `/pt-br/`; a plain link list is shown if JS is off.
- AC2: Language switch in the header keeps the current section (anchor).
- AC3: All UI strings and content exist in both languages; the build fails if a key is missing.
- AC4: `<html lang>` and `hreflang` alternate links are correct per page.

### R-03 · Themes (light and dark)
- AC1: Default follows `prefers-color-scheme`; when unknown, dark.
- AC2: Toggle in the header; choice persists in `localStorage`.
- AC3: No flash of the wrong theme on load.
- AC4: Both themes meet WCAG AA contrast (4.5:1 text, 3:1 large text and UI).

### R-04 · Hero
- AC1: Name, title "Senior Software Engineer · Mobile · Fullstack · IA", one-line pitch, location (Campinas - SP · Remote).
- AC2: Primary CTA "Fale comigo / Get in touch" (→ Contact), secondary "LinkedIn", tertiary "Baixar currículo / Download resume" (PDF).
- AC3: Illustration: code → web panel → **mobile app (highlight)** → AI core → servers and cloud, joined by dashed lines (same concept as `assets/Capa LinkedIn Ilustrada.png`), drawn in SVG so it adapts to theme.
- AC4: On mobile the illustration is simplified (phone + AI core) and placed below the text.

### R-05 · About
- AC1: Text from CLAUDE.md "Sobre", max 3 short paragraphs.
- AC2: Side facts: location, English level, education, domains worked (fintech, sales force, HR, logistics, security, social impact).

### R-06 · Numbers
- AC1: Five stats: **8+ anos em mobile** · **5+ apps publicados nas lojas** · **2+ integrações com Native Modules** · **10.000+ itens no carrinho** · **22 dias → 5 minutos**.
- AC2: Each stat has a one-line caption with its context (company/project).
- AC3: Count-up animation runs once when visible; final value is in the HTML (readable without JS and by screen readers).

### R-07 · Projects
- AC1: Cards for: Casas Bahia Pay, Fieldy, Rondaweb Patrol, Pontualle Mobile, Plataforma de impacto social (Pasquali), Monitor Rondaweb, ControlKM.
- AC2: Each card shows: name, one-liner, company · period, platform tags (Mobile / Web / Backend), stack chips, and store links when they exist (Google Play, App Store, Web).
- AC3: Each card expands in place to show **Context → Challenge → Solution → Impact**; only one card expanded at a time; expansion is keyboard accessible (`button` with `aria-expanded`).
- AC4: Featured layout: Casas Bahia Pay and Fieldy are large cards; others are in a grid.
- AC5: Filter chips: All · Mobile · Web · Backend · Native modules. Filtering animates lightly and announces the result count to screen readers.
- AC6: Internal or unpublished apps (none today) show a neutral tag ("Uso interno" / "Internal use") instead of store links.
- AC7: External links open in a new tab with `rel="noopener noreferrer"` and an accessible label ("Fieldy on Google Play").

### R-08 · Experience timeline
- AC1: Vertical timeline 2009 → today, newest first, 6 entries (Invillia, Pasquali, Fieldy, Ineltec Mobile, Rhemasystem, Ineltec Support).
- AC2: Each entry: role, company, period, location/mode, 2–4 bullets, stack chips.
- AC3: Older entries (Rhemasystem, Ineltec Support) are collapsed by default ("Ver início da carreira / Show early career").
- AC4: Era markers on the line: *ERP & infra (2009–2017)* → *Mobile (2017–)* → *Fullstack + AI (2022–)*.

### R-09 · Skills
- AC1: Groups: Mobile, Backend, Frontend, Cloud & DevOps, Quality, Architecture, AI & automation.
- AC2: Chips only, no percentage bars or self-ratings.
- AC3: The three "proof" areas (Mobile, Backend, AI) come first and are visually stronger.

### R-10 · AI in engineering
- AC1: Explains how AI is used daily, in 5 blocks: Spec Driven Development (spec as source of truth; used ~1 year at Casas Bahia Pay and personal projects) · Assistants (Copilot, Claude Code, Cursor) · MCP servers (Jira, Figma, GitHub, Context7) · Reusable skills keeping the team LLM-agnostic · Automation (n8n + local LLM pipeline).
- AC2: Contains the n8n case: XML folders → JSON → Llama 3.2 on Ollama filters vehicle records → import into PostgreSQL.
- AC3: Closing line: "IA não substitui o engenheiro, ela multiplica o que um bom engenheiro entrega."
- AC4: Uses the purple AI accent.

### R-11 · Certifications
- AC1: List of 9 certifications with issuer and year; each links to its certificate.
- AC2: Compact grid; issuer shown as text (no logos).

### R-12 · Contact
- AC1: E-mail (mailto + "copy" button with confirmation), LinkedIn, resume download in the page's language (PT-BR PDF on `/pt-br/`, EN PDF on `/en/`).
- AC2: No phone number in the site pages (the downloadable PDF may contain it).
- AC3: No form (static site, no backend).

### R-13 · Footer
- AC1: Name, year, "Built with Next.js · Tailwind · hosted on GitHub Pages", language and theme switches repeated.

## 5. Non-functional requirements

| ID | Requirement | Acceptance |
|----|-------------|-----------|
| NF-01 | Performance | Lighthouse ≥ 95 (mobile) for Performance; LCP < 2.0 s on 4G. No separate JS size budget (Next 16 + React 19 alone ship ~176 KB; Lighthouse is the gate) |
| NF-02 | Accessibility | Lighthouse ≥ 95; keyboard-only navigation works; visible focus; skip-to-content link; semantic landmarks |
| NF-03 | SEO | Lighthouse SEO 100; title/description per locale; Open Graph + Twitter card image (1200×630); `sitemap.xml`; `robots.txt`; JSON-LD `Person` |
| NF-04 | Motion | All animations respect `prefers-reduced-motion: reduce` (no movement, only instant state changes) |
| NF-05 | Responsiveness | Layout tested at 360, 390, 768, 1024, 1280, 1440 px; no horizontal scroll |
| NF-06 | Static hosting | Works as plain files on GitHub Pages; no server features |
| NF-07 | Maintainability | Content changes require editing only `src/content` / `src/translations`, never components |
| NF-08 | Privacy | No tracking cookies; no phone number in the pages; analytics optional and cookie-less only |

## 6. Out of scope (v1)

- Blog, CMS, contact form, project detail pages, GitHub repositories section, analytics, custom domain.
- These are listed as v2 candidates in `05-tasks.md`.
