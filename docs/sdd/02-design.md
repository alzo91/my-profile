# 02 · Design: layout, visual system and motion

## 1. Design direction

**"Engineering blueprint at night."** A dark, calm canvas with a subtle dot grid (as in the LinkedIn cover). Content sits on slightly raised surfaces. Color is used sparingly and **with meaning**:

| Color | Meaning | Where |
|-------|---------|-------|
| Teal `#5EEAD4` / `#0F766E` | Mobile + primary actions | CTAs, active nav, mobile tags, links |
| Amber `#F59E0B` | Impact / numbers | Stats, "impact" lines in projects |
| Purple `#A78BFA` | AI | AI section, AI tags, AI core in the hero |
| Blue `#60A5FA` | Cloud / backend | Backend & cloud tags, cloud in the hero |

One accent per element. Never mix two accents on the same component (except the hero illustration).

## 2. Tokens

### 2.1 Colors

| Token | Dark (default) | Light |
|-------|----------------|-------|
| `bg` | `#0B1220` | `#F8FAFC` |
| `bg-grid-dot` | `#1E293B` (40% opacity) | `#CBD5E1` (50%) |
| `surface` | `#111A2E` | `#FFFFFF` |
| `surface-raised` | `#16213A` | `#F1F5F9` |
| `border` | `#1E293B` | `#E2E8F0` |
| `text` | `#E2E8F0` | `#0B1220` |
| `text-muted` | `#94A3B8` | `#475569` |
| `accent` (teal) | `#5EEAD4` | `#0F766E` |
| `accent-strong` | `#0F766E` | `#115E59` |
| `impact` (amber) | `#F59E0B` | `#B45309` |
| `ai` (purple) | `#A78BFA` | `#7C3AED` |
| `cloud` (blue) | `#60A5FA` | `#2563EB` |
| `focus-ring` | `#5EEAD4` | `#0F766E` |

Light theme uses the darker variant of each accent so text contrast stays ≥ 4.5:1 on white. All pairs must be checked during implementation (task T-2.1).

### 2.2 Typography

| Role | Font | Size (mobile → desktop) | Weight |
|------|------|-------------------------|--------|
| Display (hero name) | Space Grotesk | 40 → 64 px | 700 |
| H2 (section title) | Space Grotesk | 28 → 40 px | 600 |
| H3 (card title) | Space Grotesk | 20 → 22 px | 600 |
| Body | Inter | 16 → 17 px, line-height 1.65 | 400 |
| Small / caption | Inter | 14 px | 400/500 |
| Eyebrow, chips, numbers' unit, code-ish details | JetBrains Mono | 12–13 px, uppercase eyebrows, letter-spacing 0.08em | 500 |

Max text width: **68 characters** (`~42rem`).

### 2.3 Spacing, radius, elevation

- 4 px base scale (4, 8, 12, 16, 24, 32, 48, 64, 96, 128).
- Section vertical padding: 96 px desktop, 64 px mobile.
- Container: max 1200 px, side padding 24 px (mobile 20 px).
- Radius: chips 999 px · buttons 12 px · cards 16 px · phone frame 28 px.
- Elevation: no heavy shadows. Dark theme uses **border + 1-step lighter surface**; light theme uses border + very soft shadow (`0 1px 2px` + `0 8px 24px` at 6% opacity).

### 2.4 Recurring elements

- **Section header**: mono eyebrow with index (`02 · SOBRE`), H2, optional one-line lead in muted text.
- **Chip**: mono 12 px, border, transparent background; colored dot on the left by category (teal mobile, blue backend/cloud, purple AI, neutral others).
- **Store link button**: outline button with small platform icon (generic Android / Apple / globe glyphs, not the official badges) + label "Google Play", "App Store", "Web".
- **Dashed connector**: the 1.5 px dashed line from the cover, reused as section dividers and in the timeline.

## 3. Page layout and wireframes

Desktop 1280 px wireframes; mobile notes below each.

### 3.1 Header (sticky, 64 px)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ AZ_  Alisson Zotarelli     Sobre Projetos Experiência Skills IA Contato  │
│                                                    PT|EN  ◐   [Fale comigo]│
└──────────────────────────────────────────────────────────────────────────┘
```
- Transparent over the hero; gets `surface` background + bottom border + backdrop blur after 24 px of scroll.
- Mobile: logo · theme toggle · menu button. Menu opens a full-screen sheet with big links, language switch and CTA.

### 3.2 Hero (min-height ~ 88vh)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ · · · · · · · · · · · · · dot grid · · · · · · · · · · · · · · · · · · · │
│  // SENIOR SOFTWARE ENGINEER                 ┌code┐                      │
│                                              └─┬──┘   ┌──────┐   (✦)    │
│  Alisson                                  ┌web─┴──┐ ┌─┤ APP  ├──┤ AI ├ ☁ │
│  Zotarelli                                │ ▂▅▃█▄ │ │ │ ▭▭▭  │  └────┘ ▤ │
│                                           └───────┘ │ │ [CTA]│        ▤ │
│  Mobile · Fullstack · IA                            └─┴──────┘        ▤ │
│  Construo apps React Native e Flutter que chegam                         │
│  às lojas, com APIs, dashboards e nuvem por trás.                        │
│                                                                          │
│  [ Fale comigo ]  [ LinkedIn ↗ ]   ↓ Baixar currículo                    │
│  📍 Campinas - SP · Remoto · PT / EN                                     │
└──────────────────────────────────────────────────────────────────────────┘
```
- Grid: text 5 columns, illustration 7 columns.
- The **phone** is the largest and brightest node (teal border); the AI core is purple; the cloud blue; the CTA bar inside the phone is amber, exactly as in the cover.
- Mobile: text first, then a compact illustration (phone + AI core + cloud) at 100% width, ~240 px tall.

### 3.3 About

```
│  02 · SOBRE                                                              │
│  Do app ao servidor, com IA no fluxo.                                    │
│                                                                          │
│  [ 3 short paragraphs, 68ch ]                 ┌────────────────────────┐ │
│                                               │ 📍 Campinas - SP       │ │
│                                               │ 🌐 Inglês avançado (C1)│ │
│                                               │ 🎓 ADS · 2012          │ │
│                                               │ Domínios: fintech,     │ │
│                                               │ força de vendas, RH,   │ │
│                                               │ logística, segurança,  │ │
│                                               │ impacto social         │ │
│                                               └────────────────────────┘ │
```
- Mobile: facts card goes under the text.

### 3.4 Numbers

```
│  ┌────────┐ ┌──────────┐ ┌──────────────┐ ┌──────────┐ ┌──────────────┐  │
│  │ 8+     │ │ 5+       │ │ 2+           │ │ 10.000+  │ │ 22 dias →    │  │
│  │ anos em│ │ apps nas │ │ integrações  │ │ itens no │ │ 5 min        │  │
│  │ mobile │ │ lojas    │ │ Native Mod.  │ │ carrinho │ │ relatório    │  │
│  └────────┘ └──────────┘ └──────────────┘ └──────────┘ └──────────────┘  │
```
- Numbers in Space Grotesk 48 px, amber; caption muted; context in mono.
- Mobile: 2 columns, last card spans both. From 768 px: 3 + 2, the before→after card spans two columns.

### 3.5 Projects

```
│  04 · PROJETOS                                                           │
│  Apps nas lojas, plataformas em produção.                                │
│  ( Todos ) ( Mobile ) ( Web ) ( Backend ) ( Native modules )             │
│                                                                          │
│  ┌───────────────────────────────┐ ┌──────────────────────────────────┐  │
│  │ FINTECH · 2025–2026           │ │ FORÇA DE VENDAS · 2022–2025      │  │
│  │ Casas Bahia Pay               │ │ Fieldy                           │  │
│  │ Cartão com limite garantido   │ │ PDV, metas, jornada e despesas   │  │
│  │ ★ 200 mil+ cartões virtuais   │ │ ★ 10.000+ itens no carrinho      │  │
│  │ •RN CLI •PIX •MCP             │ │ •RN •Next.js •NestJS •AWS        │  │
│  │                               │ │ [Google Play] [App Store] [Web]  │  │
│  │ [ Ver detalhes ▾ ]            │ │ [ Ver detalhes ▾ ]               │  │
│  └───────────────────────────────┘ └──────────────────────────────────┘  │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐                      │
│  │ Rondaweb     │ │ Pontualle    │ │ Impacto      │                      │
│  │ Patrol       │ │ Mobile       │ │ social (ONGs)│                      │
│  └──────────────┘ └──────────────┘ └──────────────┘                      │
│  ┌──────────────┐ ┌──────────────┐                                       │
│  │ Monitor      │ │ ControlKM    │                                       │
│  │ Rondaweb     │ │ uso interno  │                                       │
│  └──────────────┘ └──────────────┘                                       │
```
- Expanded card (in place, pushes content down):

```
│  ┌──────────────────────────────────────────────────────────────────┐    │
│  │ Fieldy                                                     [✕]   │    │
│  │ CONTEXTO   Plataforma para empresas de grande porte...           │    │
│  │ DESAFIO    Carrinho com 10.000+ itens filtráveis em aparelhos... │    │
│  │ SOLUÇÃO    FlashList + FlatList otimizada, memoização, banco...  │    │
│  │ NATIVO     Native Module Android/Java para maquininha PagSeguro  │    │
│  │ IMPACTO    Pedido de venda (PDF) direto no CRM do cliente        │    │
│  │ STACK      •RN •Redux-Saga •Apollo •NestJS •Prisma •Lambda ...   │    │
│  └──────────────────────────────────────────────────────────────────┘    │
```
- Labels in mono eyebrow style on the left column (desktop) / above (mobile).
- The "IMPACTO" line uses amber. Native module lines get a small `</>` icon.
- Mobile: all cards single column; featured cards just come first.

### 3.6 Experience timeline

```
│  05 · EXPERIÊNCIA                                                        │
│                                                                          │
│  2025 ─●─ Senior Mobile Developer · Invillia → Casas Bahia Pay           │
│        ┆  dez/2025 – dez/2026 · React Native                             │
│        ┆  • ...                                                          │
│  2025 ─●─ React Native Developer · Pasquali Solution (EUA, remoto)       │
│        ┆                                                                 │
│  2022 ─●─ Fullstack Engineer · Fieldy                                    │
│        ┆                                                                 │
│  ╌╌╌ FULLSTACK + IA ╌╌╌                                                  │
│  2017 ─●─ Mobile Engineer · Ineltec                                      │
│  ╌╌╌ MOBILE ╌╌╌                                                          │
│        [ Ver início da carreira (2009–2017) ▾ ]                          │
```
- Line is the dashed connector; dot is teal for mobile roles, neutral for earlier.
- Desktop: year in a left rail (mono), content on the right. Mobile: year above the title.

### 3.7 Skills

- 7 groups in a masonry-like 3-column grid (1 column on mobile).
- First row: Mobile (teal), Backend (blue), AI & automation (purple) with a stronger border; then Frontend, Cloud & DevOps, Quality, Architecture.

### 3.8 AI in engineering

```
│  07 · IA NA ENGENHARIA                                     (purple tint) │
│  IA não substitui o engenheiro. Ela multiplica.                          │
│                                                                          │
│  ┌ Assistentes ──┐ ┌ MCP ──────────┐ ┌ Skills ───────┐ ┌ Automação ────┐ │
│  │ Copilot,      │ │ Jira, Figma,  │ │ Reutilizáveis,│ │ n8n + Ollama  │ │
│  │ Claude Code,  │ │ GitHub,       │ │ time agnóstico│ │ (Llama 3.2)   │ │
│  │ Cursor        │ │ Context7      │ │ de LLM        │ │               │ │
│  └───────────────┘ └───────────────┘ └───────────────┘ └───────────────┘ │
│                                                                          │
│  Pipeline n8n:  [XML] ╌▶ [JSON] ╌▶ [✦ Llama 3.2] ╌▶ [veículos] ╌▶ [PG]   │
```
- The pipeline is a small horizontal flow diagram (stacks vertically on mobile) reusing the dashed connectors; the dashes animate once when in view.
- Background: very subtle purple radial glow behind the section (8% opacity).

### 3.9 Certifications

- 3-column compact list (2 on tablet, 1 on mobile): title (link), "Full Cycle · 2024" muted. Small arrow ↗ on hover.

### 3.10 Contact

```
│                     Vamos conversar?                                     │
│       Aberto a vagas Senior Mobile / Software Engineer,                  │
│                 Brasil e remoto internacional.                           │
│                                                                          │
│      [ ✉ alzo.zotarelli@gmail.com  ⧉ ]   [ LinkedIn ↗ ]   [ ↓ CV ]       │
```
- Centered, generous whitespace; copy button shows "Copiado!" for 2 s (with `aria-live`).

## 4. Motion (light transitions)

Rule: **motion explains, never decorates for its own sake.** Durations 150–500 ms, easing `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out-quint). CSS-first; no heavy animation library.

| Element | Animation | Duration |
|---------|-----------|----------|
| Section enter | Fade + translateY 12 px → 0, once, when 15% visible; children staggered 60 ms | 450 ms |
| Hero illustration | Dashed lines "flow" (stroke-dashoffset loop, slow, 12 s); nodes fade in left→right on load | 600 ms total intro |
| Hero AI core | Very slow pulse of the outer dashed ring (scale 1 → 1.04) | 4 s loop |
| Numbers | Count-up once when visible | 1.2 s |
| Card hover | translateY −2 px, border → accent at 40% | 150 ms |
| Card expand | Height auto via grid-rows 0fr → 1fr + content fade | 300 ms |
| Filter change | Removed cards fade out, remaining reflow (FLIP-lite via CSS `view-transition` if supported, plain fade otherwise) | 250 ms |
| Theme switch | Colors cross-fade (`transition: background-color, color, border-color`) | 200 ms |
| Header | Background/blur fade after scroll | 200 ms |
| AI pipeline | Dashes travel along the flow once when visible | 1.5 s |

`prefers-reduced-motion: reduce` → all of the above become instant; looping animations stop; count-up shows the final value.

## 5. Imagery and icons

- Hero illustration: hand-built inline SVG based on the LinkedIn cover, colors from tokens so it works in both themes.
- Icons: one outline icon set, 1.5 px stroke (e.g. Lucide). Generic glyphs for Android/Apple/Web, not official store badges.
- No photos of third parties; no company logos; no app screenshots unless authorized (v2 candidate: own screenshots of public store listings, if allowed).
- Optional: personal photo in About (only if you want; not required by the spec).
- Open Graph image: 1200×630 crop of the hero illustration + name and title.
