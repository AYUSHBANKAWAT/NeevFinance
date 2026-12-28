# Neev Wealth — Modular Read-Only Wealth & Finance Portal

A responsive **React 18 + Vite + Tailwind CSS v4 + TypeScript** web application built as a **modular monolith** with route-level structure and isolated feature error boundaries.

- **Design System Contract:** [DESIGN.md](./DESIGN.md)
- **Stitch Project:** `projects/10570170783583958403`

## Architecture

```text
src/
├── shared/                  # Shell, design tokens, formatting utils, ErrorBoundary
│   ├── config/
│   │   ├── env.ts           # Typed dev/prod env config & URL validation
│   │   └── siteConfig.ts    # Brand name, contact emails, regulatory footer copy
│   ├── types/routes.ts
│   ├── utils/format.ts      # INR Cr / L currency formatting
│   └── ui/                  # Layout, Reveal, ErrorBoundary, ArchitecturalVisual
├── features/                # Self-contained feature modules
│   ├── home/                # 12-col modular bento landing page
│   ├── products/            # 9-product catalog, search, comparison table, modal
│   ├── notifications/       # India & finance regulatory log + validated API adapter
│   ├── calculators/         # Pure math.ts + SIP, Step-Up SIP, SWP, Retirement
│   ├── global-desk/         # NRI, NRE/NRO/PIS, GIFT City & DTAA reference
│   ├── about/               # Principles, founder profile, partner credentials
│   ├── portal/              # Official FundzBazar link (+ dev-only read-only preview)
│   └── contact/             # Offices & validated local inquiry form
├── App.tsx                  # Hash-scroll layout with ErrorBoundary per section
├── index.css                # Tailwind v4 + DESIGN.md CSS variables + controls
└── main.tsx
tests/
└── app.test.mjs             # Node built-in test runner (env, feed, storage, math, headers)
```

## Dev vs Prod Environments

| Aspect | Development (`dev` branch) | Production (`main` branch) |
| :--- | :--- | :--- |
| Env file | `.env.development` (override with `.env.development.local`) | `.env.production` (override with `.env.production.local`) |
| `VITE_APP_ENV` | `development` | `production` |
| `VITE_ENABLE_DEMO_PORTAL` | `true` (shows read-only sample dashboard button) | `false` (shows only official FundzBazar sign-in) |
| `VITE_ENABLE_DEV_BANNER` | `true` (shows `DEV` badge in header) | `false` |
| CI workflow | `.github/workflows/ci-dev.yml` (`environment: development`) | `.github/workflows/ci-prod.yml` (`environment: production`) |
| Vercel deployment | Preview deployment (`dev` branch) | Production deployment (`main` branch) |

> **Note:** Never put secrets or API keys in `VITE_*` variables — Vite embeds them into client-side JavaScript.

### Scripts

```bash
npm run dev           # Start dev server in development mode
npm run dev:prod      # Start dev server in production mode
npm run build:dev     # Type-check + build with .env.development
npm run build:prod    # Type-check + build with .env.production (alias: npm run build)
npm run preview:dev   # Preview built bundle in development mode
npm run preview:prod  # Preview built bundle in production mode
npm run typecheck     # Run TypeScript check only
npm test              # Run unit tests (env, feed validation, storage, math, headers)
```

### Vercel Environment Setup

1. Keep `main` mapped to **Production** in Vercel (`VITE_APP_ENV=production`, `VITE_ENABLE_DEMO_PORTAL=false`, `VITE_ENABLE_DEV_BANNER=false`).
2. Push the `dev` branch when ready so Vercel creates **Preview** deployments for `dev` (`VITE_APP_ENV=development`, `VITE_ENABLE_DEMO_PORTAL=true`, `VITE_ENABLE_DEV_BANNER=true`).
3. Optionally configure `VITE_NOTIFICATIONS_API_URL` per environment in **Vercel Project Settings → Environment Variables** (must be HTTPS or a same-origin relative path returning JSON).

## Customization Points

- **Brand & contact details:** edit `src/shared/config/siteConfig.ts`.
- **Environment flags:** edit `.env.development` / `.env.production` (or local `.env.*.local` overrides).
- **Live India & finance notifications feed:** set `VITE_NOTIFICATIONS_API_URL` to an HTTPS JSON endpoint returning `FinanceNotification[]`. `src/features/notifications/feedService.ts` validates each item and falls back cleanly to bundled notices when unset or invalid.
- **Leadership & office hubs:** edit `src/features/about/data.ts` and `src/features/contact/data.ts`.
- **Products catalog:** edit `src/features/products/data.ts`.
