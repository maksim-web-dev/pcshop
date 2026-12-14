# PCShop — AI-Assisted Development

This document describes the actual AI-assisted development workflow used to build PCShop. It covers methodology, tooling, what worked, and real examples of defects discovered and fixed during AI review cycles.

---

## Workflow Overview

The project was built across 6 phases. Each phase had a fixed scope, explicit entry/exit gates, and required project-owner approval before proceeding.

```
Phase 1: Specification & Design
Phase 2: AI Development Environment
Phase 3: Frontend Foundation
Phase 4: Component Implementation (44 components)
Phase 5: Page Development (4 pages)
Phase 6: AI Quality Assurance
```

Each step was driven by a prompt file (`structure/steps/phase0N-*/promptNN.md`). Execution results were saved as `resultNN.md`. Human approval decisions were recorded in `promptNN_human_approval.md` files. No step proceeded without an explicit instruction.

---

## Phase 1 — Specification-Driven Development

The project started with a machine-readable specification before any code was written:
- `structure/project.md` — data model, API contract, entity relationships, field names, pagination shape
- `structure/plan.md` — phased roadmap
- Three architecture plans (backend, frontend, design)

Having an explicit API contract up front eliminated entire classes of integration surprises later. When frontend hooks were implemented in Phase 3–5, they referenced `structure/project.md` as the authoritative source — not the implementation.

### Google Stitch Design Iterations

Three visual themes were generated using Google Stitch from hand-crafted prompts. Each prompt specified: colour palette, typography, component inventory, mock data format, and responsive breakpoints. After generation, an AI design review evaluated 13 dimensions (colour contrast, typography consistency, responsive layout, component completeness). V2 refinements were applied based on structured feedback.

The design artifacts live in `structure/design/stitch/{page}/{theme}/`. The HTML exports were never copied into React components — only the `approved-design-guidance.md` files were used as implementation references.

---

## Phase 2 — Context Engineering and CLAUDE.md

The root `CLAUDE.md` file is loaded automatically at the start of every Claude Code session. It contains:
- Project overview, current phase, baseline test counts
- Architecture rules (CSS-first theming, no hardcoded hex, one codebase for three themes)
- Source-of-truth priority table
- Validation commands with expected exit codes
- Scope and approval boundaries (what Claude is NOT allowed to do without explicit instruction)

This prevents drift between sessions. When a new session started mid-project, `CLAUDE.md` provided enough context to continue without recapping the entire history.

**Context-loading rules** (`structure/ai/context-engineering.md`):
- Each task type has a minimum and maximum context set
- Loading all 9 approved-design-guidance files for a single-component task is an anti-pattern
- Prevents token waste and reduces hallucination surface area

---

## Phase 2 — Four Custom Skills

Skills are CLAUDE.md-equivalent files for specific agent personas:

| Skill | File | Purpose |
|---|---|---|
| `design-system` | `.claude/skills/design-system/SKILL.md` | Token validation, semantic token contract |
| `react-component` | `.claude/skills/react-component/SKILL.md` | Implementation brief → React component |
| `visual-review` | `.claude/skills/visual-review/SKILL.md` | Screenshot analysis, deviation taxonomy |
| `implement-page` | `.claude/skills/implement-page/SKILL.md` | Full-page orchestration |

### Seven Subagents

| Agent | Role |
|---|---|
| `frontend-architect` | Architecture planning only — no code |
| `frontend-developer` | Implements approved plans |
| `code-reviewer` | Read-only review of produced code |
| `visual-reviewer` | Reviews screenshots against design guidance |
| `design-system-architect` | Token validation and CSS token decisions |
| `ui-designer` | Translates specs into component breakdowns |
| `qa-engineer` | Test scenario derivation and execution |

The correction loop in practice: `frontend-developer` produces code → `code-reviewer` raises findings → `frontend-developer` applies corrections → `code-reviewer` re-reviews → merge. This ran 10+ times across Phase 4 and 5.

---

## Phase 2 — Playwright MCP Integration

Playwright MCP (`@playwright/mcp@0.0.86`, Firefox, headless) enabled browser-based visual verification inside AI sessions. The `visual-reviewer` agent navigated to running app URLs, took screenshots, and compared rendered output to design guidance — without any manual screenshot step.

**Configuration constraint discovered:** Chrome was absent from this environment. The `.mcp.json` explicitly pins `--browser firefox` to prevent silent fallback failures.

**Foreground vs background subagents:** Explicit allow entries in `settings.local.json` are applied for foreground subagents. Background subagent permission propagation was not tested during this project — use foreground subagents for MCP tools and Bash commands to ensure auto-approval.

---

## Execution Profiles

Three profiles balanced speed vs coverage:

| Profile | When used | Agents | Validation |
|---|---|---|---|
| FAST | Simple stateless UI component | Inline, no subagents | Unit tests only |
| STANDARD | Behavioral component or page section | developer + reviewer | Targeted E2E |
| FULL | Phase/group closure | All agents | Complete regression suite |

Phase 6 mixed STANDARD and FULL profiles. Closure steps (60, 60a, 68, 69, 69a) used FULL — running tsc, lint, unit tests, E2E, build, and all Python validators. Correction steps (63–67b) used STANDARD — targeted tests plus unit suite, without the full E2E run on every iteration.

---

## Phase 6 — Independent Review and Correction Cycles

### Visual Deviations Found and Fixed

The visual-reviewer agent compared candidates against `approved-design-guidance.md` files and found real defects:

**D-01 (Step 62) — Premium NotFoundPage used Inter instead of Playfair Display**
- Root cause: `font-display` class missing from h1 and 404 indicator
- Fix: Added `font-display` class; removed conflicting `font-bold` (Premium heading weight is 400)

**D-02/D-03 (Step 62) — Gaming NotFoundPage: Inter instead of Rajdhani, text not uppercase**
- Root cause: Same missing `font-display` class; `text-transform: uppercase` not applied
- Fix: Introduced `--text-transform-display` token (gaming=uppercase, others=none); `.text-transform-display` CSS utility applied

**D-05 (Step 62) — Premium ProductPage CTA was secondary (outline) instead of primary (filled)**
- Root cause: Hardcoded `ctaVariant='secondary'` override in `ProductPage.tsx` for premium theme
- Fix: Removed override — CTA is always `primary` per spec

**D-06 (Step 62) — SpecBadge not implemented**
- Entire new component built: GPU/RAM/CPU parameter badges with per-theme CSS token visibility control

**D-07 (Step 62) — ProductPage tablet layout used wrong breakpoint**
- Root cause: `lg:grid-cols-2` = 1024px; spec requires `md:` = 768px
- Fix: Changed breakpoint; tablet product page page-height changed from 1616px → 1112px (confirmed by visual regression)

**N-01/N-02 (Step 63) — Gaming CTA button used Inter instead of Rajdhani, sentence case instead of uppercase**
- Root cause: No CSS token for CTA font family
- Fix: Introduced `--cta-font-family` / `--cta-font-weight` component tokens; `font-cta font-cta-weight` applied to Button primary

**N-03 (Step 63) — SpecBadge absent on ProductCard (catalog/homepage)**
- Root cause: `GET /api/products` returned no `parameters[]`
- Fix: Extended backend repository with batched IN-clause JOIN (Step 66); 6 Prisma query events for any page size (no additional queries per product row)

### Technical Defects Fixed

**TD-17 (Step 68) — Backend test multi-file prom-client registry conflict**
- `fastify-metrics` registered default Prometheus metrics multiple times when 3 test files ran simultaneously
- Fix: `register.clear()` in `tests/helpers/setup.ts` before each `buildServer()`

**Visual spec race condition (Step 69) — `premium-product-768.png` dimension difference between runs**
- Root cause: `waitForContent` waited for heading only; related products load in a separate TanStack Query
- In run 1 (fresh server): related products loaded before screenshot; in run 2 (warm server): screenshot taken first
- Fix: Added `await page.waitForLoadState('networkidle')` after heading wait → 36/36 IDENTICAL

---

## Phase 6 — Human Approval Gates

Approval gates were explicit human decision points, not auto-proceed:

1. **Phase closure approvals** — each phase required `promptNN_human_approval.md` with signed checkboxes
2. **Visual baseline promotion** — candidates were NOT promoted automatically; owner reviewed 36 PNGs and signed the approval document
3. **Technical debt decisions** — dependency upgrades required explicit owner approval; deferred items received explicit no-deploy restrictions rather than silent deferral
4. **Design conflict resolutions** — when two specs contradicted (e.g. Gaming catalog 3 vs 4 columns), the conflict was surfaced to the owner rather than silently resolved

---

## AI-Generated Assets

Hero and category images are AI-generated WebP files committed to `frontend/public/images/`. They are testing/portfolio assets — production would use real product photography.

Provenance recorded in `structure/steps/phase06-ai-quality-assurance/artifacts/step67/asset-requirements.md`.

For visual regression, `placehold.co` product images are intercepted by Playwright and replaced with deterministic SVGs. This prevents network-dependent flakiness without requiring real product images.

---

## What Worked Well

- **Specification first** — API contract in `project.md` eliminated integration surprises
- **CSS-first theming** — CSS custom property tokens made three themes maintainable from one codebase; zero theme-specific JSX branching for 42 of 44 components
- **Independent reviewers** — `code-reviewer` caught real bugs the developer agent missed (incorrect `aria-disabled` without suppressing click handlers; missing `useEffect` cleanup; wrong snapshot path templates)
- **Structured deviation taxonomy** — CRITICAL / MAJOR / MINOR / COSMETIC / IMPL_VERIFY severity levels prevented visual noise from blocking real defects
- **CLAUDE.md context bounds** — explicit scope rules ("do not modify files outside task scope", "do not begin later phases automatically") prevented scope creep in long sessions

## What Required More Iteration

- **Visual fidelity** — the first full visual review (Step 62) found 7 confirmed deviations requiring Steps 63–65 to resolve; typography and token alignment needed multiple correction cycles
- **Reproducible visual captures** — achieving 36/36 pixel-identical screenshots required fixing a race condition in the visual spec (Step 69) that only manifested between warm/cold server runs
- **pytest availability** — the Python test runner (pytest) was absent in the execution environment; validators were confirmed passing but the test runner results relied on prior-session confirmation