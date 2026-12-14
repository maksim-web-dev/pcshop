# Step 70a — Documentation Accuracy Review — Result

**Prompt:** `prompt70a.md`  
**Date:** 2026-12-14  
**Profile:** FAST — Documentation only  
**Status:** COMPLETE

---

## Summary

Step 70a corrects factual inaccuracies in the Step 70 documentation before the repository is published. 11 corrections applied across 4 files. No production source code or baselines modified.

---

## Corrections Applied

### 1. SQL query count — ARCHITECTURE.md, AI-ENGINEERING.md

**Incorrect:** "2 total queries, constant regardless of page size"  
**Evidence:** `structure/steps/phase06-ai-quality-assurance/result68.md` — N+1 guard confirms **6 Prisma query events** for any page size (1, 12, 50): BEGIN + COUNT + SELECT products + parameters IN-clause + COMMIT + status query event.  
**Files corrected:** `ARCHITECTURE.md` lines 71 and 223; `AI-ENGINEERING.md` line 141.

### 2. No Vite proxy — ARCHITECTURE.md

**Incorrect:** "The frontend Vite dev server proxies API calls to the backend in development"  
**Evidence:** `frontend/vite.config.ts` — no `server.proxy` configured. `frontend/src/services/api.ts` — Axios uses `VITE_API_URL` env var (default `http://localhost:4000`) to build base URL directly.  
**Files corrected:** `ARCHITECTURE.md` lines 17 and system overview diagram.

### 3. Frontend Node.js version — ARCHITECTURE.md

**Incorrect:** `frontend — Node 20 + Vite dev server`  
**Evidence:** `frontend/Dockerfile` → `FROM node:24.15.0-alpine`  
**Files corrected:** `ARCHITECTURE.md` infrastructure section.

### 4. OTel Collector not in docker-compose — ARCHITECTURE.md, README.md

**Incorrect:** Diagram implied OTel Collector is part of the running stack.  
**Evidence:** `docker-compose.yaml` — no `otel-collector` service defined. Backend env sets `OTEL_EXPORTER_OTLP_ENDPOINT: http://otel-collector:4318` but the collector is not deployed. OTel SDK is initialised in the backend but traces cannot be exported.  
**Files corrected:** `ARCHITECTURE.md` diagram and infrastructure section; `README.md` Known Limitations.

### 5. Grafana provisioning empty — ARCHITECTURE.md, README.md

**Incorrect:** "Grafana (dashboards from observability/)"  
**Evidence:** `find observability/grafana -type f` returns no dashboard/datasource JSON files. The provisioning volume is mounted but empty. Grafana UI is accessible but no dashboards are pre-provisioned.  
**Files corrected:** `ARCHITECTURE.md` infrastructure section; `README.md` Known Limitations.

### 6. Phase 6 mixed profiles — AI-ENGINEERING.md

**Incorrect:** "Phase 6 steps used FULL profile — every step ran tsc, lint, unit tests, E2E, build, and all Python validators"  
**Evidence:** `structure/progress.md` task records — Phase 6 step profiles: Steps 60/60a/61/61a/62/68/69/69a = FULL; Steps 63/64/65/66/67/67b = STANDARD.  
**Files corrected:** `AI-ENGINEERING.md` execution profiles section.

### 7. Background subagent permissions — AI-ENGINEERING.md

**Incorrect:** "do not inherit these entries — MCP tools and Bash commands require foreground execution for auto-approval" (stated as confirmed fact)  
**Evidence:** `structure/ai/technical-debt.md` TD-04b — "Background subagents: permission propagation **untested**; use foreground subagents until tested"  
**Files corrected:** `AI-ENGINEERING.md` Playwright MCP section.

### 8. E2E file inventory — TESTING.md

**Incorrect:** File list included `app.smoke.test.tsx` (wrong extension, wrong type) and `cart.spec.ts` (does not exist).  
**Evidence:** `ls frontend/e2e/*.spec.ts` — 9 actual files: `api-inspector.spec.ts`, `app.smoke.spec.ts`, `catalog.spec.ts`, `primitives.spec.ts`, `product.spec.ts`, `routing.spec.ts`, `showcase.spec.ts`, `theme-management.spec.ts`, `tokens.spec.ts`. No `cart.spec.ts`.  
**Files corrected:** `TESTING.md` E2E file inventory table — added 4 missing files; removed non-existent `cart.spec.ts`; corrected extension of smoke test file; removed unsupported approximate test counts; noted total 347.

### 9. Illustrative code examples — frontend/README-ua.md

**Correction:** Added a prominent note at the top of the guide stating that code examples are illustrative and simplified for explanation; exact implementations are in the source files.  
**Files corrected:** `frontend/README-ua.md` introduction paragraph.

### 10. No-public-deployment restriction preserved

Confirmed retained in `README.md` Known Limitations and throughout all documents.

---

## Verifications Performed

| Check | Result |
|---|---|
| `frontend/vite.config.ts` — no proxy | Confirmed: no `server.proxy` key |
| `frontend/Dockerfile` — Node version | Confirmed: `node:24.15.0-alpine` |
| `backend/Dockerfile` — Node version | Confirmed: `node:20-alpine` |
| `docker-compose.yaml` — otel-collector | Confirmed: not a defined service |
| `observability/grafana/provisioning/` | Confirmed: empty (no .json files) |
| `observability/prometheus/prometheus.yml` | Confirmed: scrapes backend:4000/metrics every 15s |
| `frontend/e2e/*.spec.ts` file list | Confirmed: 9 files, no cart.spec.ts |
| `backend/package.json` `db:seed` script | Confirmed: `"db:seed": "tsx prisma/seed.ts"` (backend/README-ua.md correct) |
| Phase 6 step profiles in progress.md | Confirmed: mixed STANDARD and FULL |
| TD-04b background subagent status | Confirmed: "untested" in technical-debt.md |

---

## Files Changed in Step 70a

| File | Changes |
|---|---|
| `ARCHITECTURE.md` | 5 corrections: proxy claim, SQL query count, Node.js version, OTel diagram+infra, Grafana provisioning |
| `AI-ENGINEERING.md` | 3 corrections: SQL query count, Phase 6 profiles, background subagent wording |
| `TESTING.md` | 1 correction: E2E file inventory (filename, missing files, removed non-existent cart.spec.ts) |
| `frontend/README-ua.md` | 1 correction: illustrative code example disclaimer added |
| `README.md` | 1 addition: OTel Collector + Grafana provisioning limitations |

No production source code, historical execution records, or approved baselines modified.

---

**Step 70a complete. Stopping.**