# PCShop — Architecture

---

## System Overview

```mermaid
graph LR
    Browser -->|":3000"| Frontend
    Frontend -->|"VITE_API_URL :4000/api"| Backend
    Backend -->|Prisma| DB[(PostgreSQL 16)]
    Backend -->|OTLP*| Collector[OTel Collector*]
    Backend -->|"/metrics"| Prometheus
    Prometheus --> Grafana
```

All services run in Docker Compose. Axios accesses the backend directly using the `VITE_API_URL` environment variable (default `http://localhost:4000`) — there is no Vite proxy configured.

> \* `OTEL_EXPORTER_OTLP_ENDPOINT` is set in docker-compose but no `otel-collector` service is defined. OTel is initialised in the backend but traces are not exported without a running collector.

---

## Backend

### Layer Separation

```
Routes  →  Controllers  →  Services  →  Repositories
```

| Layer | Location | Responsibility |
|---|---|---|
| Routes | `src/routes/` | HTTP endpoint declaration, Zod validation schemas, dependency wiring |
| Controllers | `src/controllers/` | Translate HTTP input to service calls, map errors to HTTP responses |
| Services | `src/services/` | Business logic, error throwing, response shaping |
| Repositories | `src/repositories/` | All Prisma queries — only layer that touches the ORM |

### Plugins

`src/plugins/` encapsulates cross-cutting concerns:
- `prisma.ts` — decorates the Fastify instance with the Prisma client (DI via fastify.decorate)
- `metrics.ts` — registers `fastify-metrics` Prometheus endpoint and custom `pcshop_active_products_total` gauge
- `otel.ts` — initialises OpenTelemetry SDK before the server starts (skipped in test mode)

### Data Model

```
ProductType  (keyboard, laptop, monitor, mouse, pc)
  └── Category           (productTypeId →)
        └── CategoryParameter   (key, type, unit?, options[])
              └── ProductParameter (value)
                    ↑
              Product  (productTypeId →, categoryId →)
```

Products store attribute values as `ProductParameter` rows linked to `CategoryParameter`. This allows per-category attribute schemas without schema migrations.

### API Endpoints

All routes are prefixed with `/api`.

| Method | Path | Description |
|---|---|---|
| GET | `/api/product-types` | List all product types |
| GET | `/api/categories` | List categories (`?productTypeId`) |
| GET | `/api/categories/:id` | Category detail with `parameters[]` |
| GET | `/api/categories/:id/parameters/:key/values` | Distinct filter values |
| GET | `/api/products` | Paginated, filtered, sorted product list |
| GET | `/api/products/:id` | Product detail with `parameters[]` |
| GET | `/health` | `{ "status": "ok" }` |
| GET | `/metrics` | Prometheus metrics |

`GET /api/products` returns `parameters[]` per product via a batched IN-clause JOIN. Measured at 6 Prisma query events for any page size (1, 12, or 50): BEGIN + COUNT + SELECT products + parameters IN-clause + COMMIT + status query event. No additional queries per product row — no N+1.

### Error Handling

Errors thrown as `AppError` (`src/errors/AppError.ts`) are caught by a global Fastify error handler and serialised as `{ "error": "<message>" }` with the matching HTTP status. Zod validation failures return `400` with a `details` array.

---

## Frontend

### Composition

```
pages/
  HomePage
    └── HeroBanner, FeaturedProducts → ProductGrid → ProductCard
    └── CategoryGrid → CategoryTile
  CatalogPage
    └── FilterPanel / FilterDrawer, SortSelect, ProductGrid, Pagination
  ProductPage
    └── ProductGallery, ProductDescription, SpecBadge, PurchaseSection
    └── RelatedProducts → ProductGrid → ProductCard
  NotFoundPage
    └── NotFoundContent
```

### Component Categories

| Category | Examples |
|---|---|
| `ui/` — theme-unaware primitives | Button, Input, Select, Radio, Badge, Card, Skeleton, Spinner, Dialog, Drawer, IconButton |
| `domain/` — business-aware | ProductCard, FilterDrawer, PurchaseSection, SpecBadge, HeroBanner, CategoryGrid, Pagination |

`ui/` components have no knowledge of stores, router, or API. `domain/` components may access stores and use hooks.

### State Separation

| State | Tool | Persistence |
|---|---|---|
| Cart (items, quantities) | Zustand `cartStore` | In-memory only (no localStorage) |
| Active theme | Zustand `themeStore` | `localStorage` key `pcshop-theme` |
| Server data (products, categories) | TanStack Query v5 | Query cache (in-memory) |
| URL-driven catalog state | React Router `searchParams` | URL |

Theme switching does not reset cart, clear filters, trigger re-fetches, or navigate away.

### URL-Driven Catalog State

`CatalogPage` treats URL search params as single source of truth:
- `productTypeId`, `categoryId`, `search`, `sortBy`, `sortDir`, `page`, `limit`
- `parseCatalogUrl(searchParams)` normalises defaults on each render
- User-specified `limit` values (e.g. `?limit=50`) are preserved across sort/filter/page navigation

### Routing

| Route | Component |
|---|---|
| `/` | HomePage |
| `/catalog` | CatalogPage |
| `/product/:id` | ProductPage |
| `*` | NotFoundPage |

Routes are lazy-loaded with React `Suspense`. UUID guard on `/product/:id` redirects invalid IDs to NotFoundPage before API call.

### FilterDrawer Responsive Behaviour

- `isDesktop = matchMedia('(min-width: 1024px)')` — derived from MediaQuery
- `drawerOpen = drawerIntentOpen && !isDesktop` — drawer closes automatically on desktop transition
- Draft filter state preserved on external/resize close; re-initialised from active filters on explicit open/dismiss

---

## CSS Token System

Three-tier architecture: **primitive** → **semantic** → **component**

```
primitive tokens      Exact hex/value constants
                      e.g. --primitive-purple-600: #7C3AED

semantic tokens       Abstract intent
                      e.g. --color-action-primary-bg: var(--primitive-purple-600)

component tokens      Component-specific behaviour
                      e.g. --spec-badge-cpu-display: inline-flex  (professional)
                           --spec-badge-cpu-display: none         (premium/gaming)
```

Theme switching sets `data-theme="gaming"` on `<html>`. Each theme's CSS file redefines semantic tokens. The HTML `data-theme` selector has higher specificity than the default declarations.

Tailwind classes map 1:1 to semantic tokens via `tailwind.config.js` (e.g. `text-text-heading` → `var(--color-text-heading)`). No hardcoded hex values or raw Tailwind colour utilities in production components.

---

## Observability

### Tracing

OpenTelemetry Node SDK with auto-instrumentations is initialised before the Fastify server when `OTEL_EXPORTER_OTLP_ENDPOINT` is set. Traces are exported via OTLP/HTTP. The SDK shuts down gracefully on `SIGTERM`.

### Metrics

`fastify-metrics` exposes a standard Prometheus endpoint at `/metrics`. Custom gauge: `pcshop_active_products_total` — queries the DB on each scrape and reports the count of active products.

Prisma query events are logged (`{ level: 'query', emit: 'event' }`) and include statement text, duration, and parameters.

### Logging

Pino structured JSON logger. In development, output is formatted by `pino-pretty`. In test, the logger is suppressed and OTel is not initialised.

---

## Infrastructure

```
docker-compose.yaml
  postgres     — PostgreSQL 16
  backend      — Node 20 Alpine + Fastify (npm run dev)
  frontend     — Node 24.15.0 Alpine + Vite dev server
  prometheus   — Prometheus (scrapes backend:4000/metrics every 15s)
  grafana      — Grafana (provisioning dir mounted; no dashboards committed)
```

> `otel-collector` is referenced in backend env (`OTEL_EXPORTER_OTLP_ENDPOINT: http://otel-collector:4318`) but is not defined as a service in docker-compose. Traces cannot be exported in the current stack.

The backend Dockerfile installs `openssl` for Prisma v5 on Alpine:

```dockerfile
FROM node:20-alpine
RUN apk add --no-cache openssl
```

---

## Request Flow

```mermaid
sequenceDiagram
    participant B as Browser
    participant F as Frontend (React)
    participant Q as TanStack Query
    participant A as Axios
    participant R as Backend Route
    participant S as Service
    participant P as Repository (Prisma)
    participant DB as PostgreSQL

    B->>F: Navigate to /catalog?productTypeId=...
    F->>Q: useProducts(queryKey)
    Q->>A: GET /api/products?...
    A->>R: HTTP request
    R->>R: Zod validation
    R->>S: productsService.list(filters)
    S->>P: productRepository.findMany(...)
    P->>DB: 6 Prisma query events (BEGIN/COUNT/SELECT/params JOIN/COMMIT/status)
    DB-->>P: rows
    P-->>S: Product[]
    S-->>R: { data, meta }
    R-->>A: 200 JSON
    A-->>Q: response
    Q-->>F: { data, isLoading, isError }
    F->>B: Render ProductGrid
```