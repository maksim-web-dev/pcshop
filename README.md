# PCShop

A computer hardware e-commerce store built as a portfolio/pet project using an AI-assisted development workflow. The application features three interchangeable visual themes — **Professional**, **Premium**, and **Gaming** — implemented CSS-first without forking business logic or component JSX.

> Built with [Claude Code](https://claude.ai/code) — Anthropic's AI coding assistant. Full AI workflow documented in [AI-ENGINEERING.md](AI-ENGINEERING.md).

---

## Themes

All three themes share identical routing, API integration, cart state, and component structure. Visual differences are driven entirely by CSS custom property tokens.

| Professional | Premium | Gaming |
|---|---|---|
| ![Professional Home](docs/screenshots/professional-home-1440.png) | ![Premium Home](docs/screenshots/premium-home-1440.png) | ![Gaming Home](docs/screenshots/gaming-home-1440.png) |
| Clean Inter typography | DM Sans + Playfair Display | Rajdhani + purple accent |

> Product images above are deterministic SVG placeholders (placehold.co intercepted by Playwright). Hero and category images are AI-generated WebP assets.

<details>
<summary>Catalog page</summary>

| Professional | Premium | Gaming |
|---|---|---|
| ![Professional Catalog](docs/screenshots/professional-catalog-1440.png) | ![Premium Catalog](docs/screenshots/premium-catalog-1440.png) | ![Gaming Catalog](docs/screenshots/gaming-catalog-1440.png) |

</details>

<details>
<summary>Product page</summary>

| Professional | Premium | Gaming |
|---|---|---|
| ![Professional Product](docs/screenshots/professional-product-1440.png) | ![Premium Product](docs/screenshots/premium-product-1440.png) | ![Gaming Product](docs/screenshots/gaming-product-1440.png) |

</details>

---

## Features

- **4 pages:** HomePage, CatalogPage, ProductPage, NotFoundPage
- **44 UI and domain components**, all three-theme-verified
- **Theme switching** at runtime — no page reload, no state reset, no re-fetch
- **Cart** with 99-item cap and per-product stock enforcement
- **Catalog filtering** by category, product parameters, sort, pagination — URL-driven state
- **FilterDrawer** with responsive behaviour: drawer on mobile, inline panel on desktop
- **SpecBadge** — GPU/RAM/CPU badges with CSS token-controlled per-theme visibility
- **Accessibility:** skip links, ARIA landmarks, focus trap + inert, reduced-motion, 44px touch targets
- **Visual regression** — 36 approved Playwright baselines (3 themes × 4 pages × 3 viewports)

---

## Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18.3.1, TypeScript 5.9.3 strict, Vite 5.4.21 |
| **Styling** | TailwindCSS 3.4.19 + CSS custom property token system |
| **State** | Zustand (cart + theme) + TanStack Query v5 (server state) |
| **HTTP** | Axios |
| **Routing** | React Router v6 |
| **Backend** | Node.js 20, Fastify 4, TypeScript 5 |
| **ORM** | Prisma 5 (PostgreSQL 16) |
| **Validation** | Zod + fastify-type-provider-zod |
| **Observability** | OpenTelemetry (OTLP) + Prometheus + Grafana + Pino |
| **Testing (FE)** | Vitest 2.1.9 + RTL + Playwright 1.65.2 |
| **Testing (BE)** | Vitest 2 (integration, real DB) |
| **Infra** | Docker Compose |

---

## Architecture

```mermaid
graph TB
    subgraph Frontend["Frontend (React + Vite)"]
        UI["UI Components\n(Button, Input, Card…)"]
        Domain["Domain Components\n(ProductCard, FilterDrawer…)"]
        Pages["Pages\n(Home, Catalog, Product, NotFound)"]
        Hooks["TanStack Query Hooks\n(useProducts, useCategories…)"]
        Store["Zustand Stores\n(cartStore, themeStore)"]
        Tokens["CSS Token System\n(primitive → semantic → component)"]
    end

    subgraph Backend["Backend (Fastify + Prisma)"]
        Routes["Routes + Zod schemas"]
        Controllers["Controllers"]
        Services["Services"]
        Repos["Repositories (Prisma)"]
        Metrics["Prometheus /metrics"]
    end

    subgraph Infra["Infrastructure"]
        PG[(PostgreSQL 16)]
        Prom[Prometheus]
        Graf[Grafana]
    end

    Browser -->|HTTP| Frontend
    Pages --> Domain --> UI
    Pages --> Hooks
    Hooks -->|Axios| Routes
    Routes --> Controllers --> Services --> Repos --> PG
    Backend --> Metrics --> Prom --> Graf
    Store --> Pages
    Tokens --> UI
    Tokens --> Domain
```

---

## Local Setup

### Prerequisites

- Docker and Docker Compose
- Node.js 20+

### Start

```bash
# 1. Copy environment file
cp .env.example .env

# 2. Start all services (Postgres, backend, frontend, Prometheus, Grafana)
docker compose up -d

# 3. Run migrations and seed database
make migrate
make seed
```

Frontend: http://localhost:3000  
Backend API: http://localhost:4000/api  
Prometheus: http://localhost:9090  
Grafana: http://localhost:3001

### Development (without Docker for frontend)

```bash
# Backend + Postgres only
docker compose up -d postgres backend

# Frontend dev server
cd frontend && npm install && npm run dev
```

---

## Testing

```bash
# Backend integration tests (requires running Postgres)
cd backend && npm test

# Frontend unit tests
cd frontend && npm test

# Frontend E2E tests (requires running dev server)
cd frontend && npm run test:e2e

# Visual regression comparison against approved baselines
cd frontend && npm run test:visual:compare

# TypeScript + lint + build
cd frontend && npx tsc --noEmit && npm run lint && npm run build
```

### Results (Phase 6 closure — 2026-12-14)

| Suite | Result |
|---|---|
| Backend integration | 27/27 |
| Frontend unit (Vitest + RTL) | 1048/1048 (60 files) |
| Frontend E2E (Playwright) | 347/347 |
| Visual regression comparison | 36/36 |
| TypeScript strict | exit 0 |
| ESLint | 0 errors |
| Production build | exit 0 |

See [TESTING.md](TESTING.md) for details.

---

## AI-Assisted Development

The project was built across 6 phases using Claude Code with structured prompt engineering:

1. **Specification** — project.md, stack, API contract, design tokens
2. **Design** — 3 themes via Google Stitch; approved-design-guidance per page/theme
3. **AI Dev Environment** — CLAUDE.md, 4 custom skills, 7 subagents, Playwright MCP
4. **Frontend Foundation** — Vite + React + TypeScript + TailwindCSS + token system
5. **Components** — 44 components, three-theme-verified, independent code review
6. **Quality Assurance** — visual regression, accessibility audit, independent visual review

See [AI-ENGINEERING.md](AI-ENGINEERING.md) for the full workflow.

---

## Known Limitations

> **No public deployment until dependency upgrades are resolved.**

| Item | Description |
|---|---|
| TD-13 | `react-router` high severity (ReDoS + open redirect, ≤7.18.3) — requires major version upgrade |
| TD-13 | Backend: 55 production vulnerabilities (fastify ≤5.12.4 + OpenTelemetry) |
| TD-10 | Fonts served from Google Fonts CDN — not self-hosted |
| TD-15 | `--color-action-secondary-active` token missing; IconButton ghost active state uses surface fallback |
| — | OTel Collector not in docker-compose — `OTEL_EXPORTER_OTLP_ENDPOINT` is set but no collector service is defined; traces cannot be exported without separately deploying a collector |
| — | Grafana provisioning directory is mounted but empty — Grafana is accessible but no dashboards are pre-provisioned |
| — | No facet counts in filter UI |
| — | Product images are placehold.co placeholders (no backend media storage) |

---

## Documentation

| Document | Description |
|---|---|
| [AI-ENGINEERING.md](AI-ENGINEERING.md) | AI-assisted development workflow and methodology |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Backend layers, frontend composition, token system, observability |
| [TESTING.md](TESTING.md) | Test suites, visual regression, baseline approval process |
| [backend/README.md](backend/README.md) | Backend API reference, data model, environment variables |
| [backend/README-ua.md](backend/README-ua.md) | Технічний опис бекенду (Ukrainian) |
| [frontend/README-ua.md](frontend/README-ua.md) | Довідник по фронтенду для Java/Kotlin розробників (Ukrainian) |
| [structure/](structure/) | Full design artifacts, step-by-step execution records, AI workflow docs |