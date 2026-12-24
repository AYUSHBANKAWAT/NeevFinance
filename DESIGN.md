# DESIGN.md — Neev Wealth

Design contract for the **Design-to-Code with Antigravity & Stitch MCP** workflow.
Compatible with Google Stitch (`stitch.withgoogle.com`), Antigravity coding agents, and React + Vite + Tailwind CSS v4.

## 1. Brand & Positioning
- **Brand Name**: Neev Wealth *(placeholder, editable in `src/data/siteConfig.ts`)*
- **Concept**: Read-only Indian wealth, multi-family office, and investment knowledge portal blending:
  - The institutional restraint and multi-family office scope of **Client Associates**
  - The product transparency, calculators, and retail clarity of **FundsIndia**
  - The modern **12-column modular bento architecture** inspired by **FinTek** (AI-first mutual fund wealth architecture) — without dark neon purple clichés.
- **Core Goal**: Give returning visitors a calm, scannable, modular reference hub for general wealth information, structured financial product guides, India & finance regulatory notifications (RBI, SEBI, Union Budget, AMFI, Income Tax, FEMA), interactive financial calculators, a read-only NRI/Global India desk, a read-only client portal preview, and office contact details.
- **Tone**: Direct, plain-spoken, institutional, zero hype, zero fake urgency. No filler adjectives, no decorative chips/badges, no em-dashes in copy.

## 2. Visual Direction & Color System
Rooted in dark forest stone, crisp architectural paper, and restrained brushed brass. Zero generic cream/rust palettes, zero dark neon glows.

| Token | Value | Role | Contrast Check |
| --- | --- | --- | --- |
| `--bg` | `#F6F7F5` | Primary gallery canvas | Base |
| `--surface` | `#FFFFFF` | Elevated bento modules, calculators, tables | Base |
| `--surface-subtle` | `#ECEFE9` | Secondary alternating bands, table header, subtle modules | Base |
| `--surface-ink` | `#0C211A` | Hero full-bleed stage, dark bento focal modules, footer | Base |
| `--surface-ink-elevated` | `#143228` | Inner surface inside dark bands (hero bento / portal preview) | Base |
| `--ink` | `#111D18` | Primary text on light surfaces | 16.4:1 on `#F6F7F5` |
| `--ink-muted` | `#44534D` | Secondary/caption text on light surfaces | 7.6:1 on `#F6F7F5` |
| `--ink-on-dark` | `#F4F6F3` | Primary text on `#0C211A` | 15.8:1 on `#0C211A` |
| `--ink-on-dark-muted` | `#B8C7C0` | Secondary text on `#0C211A` | 9.2:1 on `#0C211A` |
| `--accent` | `#0F5A41` | Primary CTA, active tab indicator, slider fill, links | 7.8:1 on `#FFFFFF` |
| `--accent-hover` | `#0A422F` | Hover state for primary CTA | 10.6:1 on `#FFFFFF` |
| `--accent-brass` | `#C8A866` | Restrained accent exclusively on `#0C211A` dark surfaces | 7.1:1 on `#0C211A` |
| `--border` | `#D5DDD8` | Hairline 1px structural dividers | Decorative/UI |
| `--border-dark` | `#234136` | Hairline 1px dividers inside dark surfaces | Decorative/UI |

## 3. Typography System
- **Single Versatile Family**: `Manrope` (Google Fonts, weights `400`, `500`, `600`, `700`, `800`).
- **Numeric Precision**: `font-variant-numeric: tabular-nums` on all currencies, percentages, calculators, dates, and financial tables (no 3rd monospace font).
- **Strict 3-Size Body Discipline** (exempting hero `<h1>` and navbar brand wordmark):
  - `--text-heading`: `clamp(1.75rem, 2.8vw, 2.35rem)` — section `<h2>` headings, line-height `1.12`, tracking `-0.03em`, weight `700`.
  - `--text-body`: `1rem` (`16px`) — all body prose, lists, subheadings (`<h3>` via weight `600`/`700`), navigation links, buttons, and controls. Line-height `1.6` for prose (`<= 65ch`).
  - `--text-sm`: `0.875rem` (`14px`) — captions, table footnotes, metadata dates, compact footer disclosures. Never `< 13px` above the fold.
- **Exempt Display Scale**:
  - Hero `<h1>`: `clamp(3rem, 6.6vw, 5.8rem)`, line-height `0.98`, tracking `-0.04em`, weight `700`.
  - Navbar Wordmark: `1.25rem`, tracking `-0.03em`, weight `800`.
- **Case Rules**: Sentence case for UI labels, navigation, and table headers. Zero tracked-out ALL CAPS micro-labels.

## 4. Modern Modular 12-Column Bento Architecture
Compartmentalize complex wealth, regulatory, and allocation information into balanced 12-column CSS Grid rows separated by clean `1px` hairlines and tonal surface shifts (never nested card-in-card borders):
- **Hero Stage (Span 7 + Span 5)**:
  - Left/Primary module (`col-span-7`): **India & Finance Dispatch** (4 latest RBI, SEBI, CBDT, AMFI notices with date, authority, and impact area).
  - Right/Secondary stacked module (`col-span-5`): **Model Sector Exposure Matrix** (proportional horizontal bars: Financial Services, IT & Digital, Healthcare, Energy & Infra, Consumer & Auto).
- **Modular Product Blueprint (Span 6 + Span 6, then Span 4 + Span 4 + Span 4)**:
  - Tonal surface contrast separating Family Office & Multi-Asset Mandates from Funds/Equity, Fixed Income/NPS, Alternatives/Gold, and Estate/Risk Advisory.
- **Interactive Calculator Module**: Full-width 12-column workbench with native range sliders (`col-span-5`) and real-time SVG compounding chart + `tabular-nums` summary (`col-span-7`).
- **Global & NRI + Regulatory Infrastructure Row (Span 7 + Span 5)**:
  - Left: Cross-border India desk overview (NRE/NRO/PIS, GIFT City/IFSC, DTAA) with custom architectural meridian visual.
  - Right: **Regulatory Reference Rails** module (SEBI, RBI, AMFI, PFRDA, IFSCA plain-text reference summary).
- **Dark Portal Preview Bento (Span 5 + Span 7)**:
  - Left narrative + CTA; right consolidated `INR 40.00 Cr` illustrative family office allocation breakdown.

## 5. Multi-Page Sitemap
1. Home (`/`) — Hero + 12-col modular bento overview
2. Products (`/products`) — Filterable 12-product catalog + sticky responsive comparison table
3. India & Finance Notifications (`/notifications`) — Searchable, sortable regulatory log with saved bookmarks
4. Calculators (`/calculators`) — Interactive SIP, Step-Up SIP, SWP, and Retirement workbench
5. Global & NRI Desk (`/global`) — Account rules, GIFT City pathways, tax treaty checklist
6. About (`/about`) — Stewardship principles, leadership structure, 8-city presence
7. Portal Preview (`/portal`) — Read-only demo sign-in and illustrative holdings register
8. Contact (`/contact`) — Regional office directory and validated local inquiry form

## 6. UI Craft & Anti-Clutter Rules
- Zero pre-heading eyebrow/kicker labels above `<h1>`/`<h2>`.
- Zero decorative badges, chips, or pill tags.
- Zero decorative `01`/`02`/Roman heading prefixes or fake `"LIVE"`/`"SCROLL"` telemetry.
- At most one primary CTA button per section; use semantic tabs, radios, or `<select>` for filters/modes.
- No nested bordered cards inside cards; separate groups with whitespace, `1px` hairlines, or tonal surface shifts.
- Explicit CSS transition properties only (`140ms-240ms`, `cubic-bezier(0.22, 1, 0.36, 1)`); never `transition: all`.
- Full `@media (prefers-reduced-motion: reduce)` support.
- Single-line desktop navigation (`<= 6` top links + wordmark + 1 compact portal action) with opaque scrolled surface separation.
