# Neev Wealth — Modular Read-Only Wealth & Finance Portal

A responsive **React 18 + Vite + Tailwind CSS v4 + TypeScript** web application built as a **modular monolith** with route-level code splitting (`React.lazy`) and isolated feature error boundaries — giving you clean module extraction seams for future subdomains or micro-frontends without runtime MFE overhead.

- **Design System Contract:** [DESIGN.md](./DESIGN.md)
- **Stitch Project:** `projects/10570170783583958403`

## Architecture

```text
src/
├── shared/                  # Shell, design tokens, formatting utils, ErrorBoundary
│   ├── config/siteConfig.ts # Brand name, contact emails, regulatory footer copy
│   ├── types/routes.ts
│   ├── utils/format.ts      # INR Cr / L currency formatting
│   └── ui/                  # Layout, Reveal, ErrorBoundary, ArchitecturalVisual
├── features/                # Self-contained, lazy-loaded feature modules
│   ├── home/                # 12-col modular bento landing page
│   ├── products/            # 12-product catalog, search, comparison table
│   ├── notifications/       # India & finance regulatory log + live API adapter
│   ├── calculators/         # Pure math.ts + SIP, Step-Up SIP, SWP, Retirement
│   ├── global-desk/         # NRI, NRE/NRO/PIS, GIFT City & DTAA reference
│   ├── about/               # Principles, leadership profiles, 8-city footprint
│   ├── portal/              # Read-only demo login & family office dashboard preview
│   └── contact/             # Regional offices & validated local inquiry form
├── App.tsx                  # Hash router with React.lazy + ErrorBoundary per route
├── index.css                # Tailwind v4 + DESIGN.md CSS variables + controls
└── main.tsx
```

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customization Points

- **Brand & contact details:** edit `src/shared/config/siteConfig.ts`.
- **Live India & finance notifications feed:** copy `.env.example` to `.env` and set `VITE_NOTIFICATIONS_API_URL` to a JSON endpoint returning `FinanceNotification[]`. `src/features/notifications/feedService.ts` falls back cleanly to bundled demo notices when unset.
- **Leadership & office hubs:** edit `src/features/about/data.ts` and `src/features/contact/data.ts`.
- **Products catalog:** edit `src/features/products/data.ts`.
- **Extracting a feature later:** each folder under `src/features/` can move directly into a separate Vite subdomain app (for example, `portal.yourdomain.com`) with minimal refactoring.
# NeevFinance
