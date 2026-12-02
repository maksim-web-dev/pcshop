# PCShop — React Component Skill

**Version:** 1.0 (2026-12-02)
**Phase:** 2 — AI Development Environment (Step 26)
**Status:** Created — session reload required to discover as `/react-component`

---

## Purpose

The React Component Skill provides Claude Code with structured instructions for implementing, refactoring, and testing PCShop React components. It enforces the approved PCShop frontend architecture — React 18, strict TypeScript, CSS-only theme differences, Zustand + TanStack Query state model — and prevents unsupported architectural decisions.

---

## Skill Identifier

| Property | Value |
|---------|-------|
| Identifier | `react-component` |
| Invocation | `/react-component` or `Skill(skill: "react-component")` |
| File location | `.claude/skills/react-component/SKILL.md` |
| Scope | Project (this repository only) |
| Discovery | Session started from project root; or session reload after creation |

**Identifier note:** Custom project skills use a simple identifier (not namespaced). The correct identifier is `react-component`, not `react-component:react-component`.

---

## When to Use This Skill

Activate when the task involves:
- Implementing a new React component
- Refactoring an existing component
- Defining TypeScript props contracts
- Handling component state and event logic
- Creating component unit tests
- Implementing shared reusable UI

Do not activate for backend tasks, token-only tasks, or pure design decisions. Use the design-system skill for token and contrast validation.

---

## Configuration Location

```
.claude/skills/react-component/
├── SKILL.md                                   # Skill instructions (this skill's source)
└── references/
    ├── context-map.md                         # Task type → minimum required context
    ├── implementation-workflow.md             # Detailed implementation steps and constraints
    └── testing-workflow.md                    # Testing strategy and execution requirements
```

---

## Activation Mechanism

Custom project skills are discovered by Claude Code at session start if the session is started from the project root directory. After creating `.claude/skills/react-component/SKILL.md`, a session reload is required.

**Verification levels:**
- Skill file exists: ✅ (created Step 26)
- Skill is discovered: Pending session reload
- Skill is explicitly invoked: Pending — cannot confirm without a fresh session
- Skill is automatically activated: Never — custom skills are explicitly invoked only
- Instructions were manually read: ✅ (this document is the design record)

**Manual verification steps (after session reload):**
1. Start a new Claude Code session from `/home/max/IdeaProjects/pcshop`
2. The session system-reminder should include `Skill: react-component` with `Path: projectSettings:react-component`
3. Invoke via `/react-component` with a component task

---

## Context-Loading Strategy

Load only what the specific task requires. See `.claude/skills/react-component/references/context-map.md` for the full selection matrix.

**Defaults by task type:**

| Task | Minimum context |
|------|----------------|
| UI primitive implementation | Component spec from `ui-primitives.md` + `semantic-tokens.md` + one theme file |
| Domain component | Spec from `product-and-catalog.md` + `semantic-tokens.md` + relevant theme file |
| Token check | `semantic-tokens.md` + affected theme file only |
| Test creation | Component source file + `plan_frontend_testing.md` |
| Responsive | `responsive-design.md` + component spec |

Never load all catalog files, all theme files, or all design guidance files for a single-component task.

---

## Implementation Workflow

See `.claude/skills/react-component/references/implementation-workflow.md` for the full workflow.

**12-step summary:**
1. Identify component and task scope
2. Locate catalog specification
3. Load design tokens and guidance (use `/design-system` when available)
4. Identify component dependencies
5. Define TypeScript props and data ownership
6. Define applicable states and events
7. **Stop here for planning briefs**
8. Implement component
9. Implement tests
10. Run validation commands
11. Report actual results

---

## Testing Workflow

See `.claude/skills/react-component/references/testing-workflow.md` for details.

**Planned stack (not yet installed — Phase 3+):**
- Vitest + React Testing Library: unit tests
- Playwright: E2E + visual regression (36 baselines: 3 themes × 4 pages × 3 viewports)

**Currently available:**
- Python validation suite: `python3 test_validation.py` — 25/25 PASS (Step 26)

Do not claim frontend test execution when `frontend/package.json` does not exist.

---

## Design System Integration

The react-component skill consumes the design-system skill for token resolution and contrast validation.

**When design-system skill is available:**
- Invoke `/design-system` before implementing any component requiring token decisions
- Get resolved token values, contrast check results, and specification compliance

**When design-system skill is unavailable:**
- Load `semantic-tokens.md` + relevant theme token file manually
- Run `python3 token_resolver.py` and `python3 validate_contrast.py` manually
- Document the fallback explicitly

**Token rules:**
- Only semantic CSS custom property tokens (never hardcoded hex)
- TailwindCSS 3.4.x mapping from `structure/design/tokens/tailwind-mapping.md`
- CSS-first theme differences
- Do not copy Stitch HTML into React components

---

## Scope Constraints

This skill covers:
- Component implementation briefs (planning)
- Component TypeScript contracts
- Component architecture decisions
- Test planning and test code

This skill does NOT cover (do not activate for these):
- Backend API changes
- Design token creation or modification
- Multi-agent orchestration
- Application initialization or configuration
- Storybook or external showcase setup

---

## Known Limitations

| Limitation | Status | Unblocked by |
|-----------|--------|-------------|
| Frontend TypeScript compile | NOT AVAILABLE | Phase 3 — frontend init |
| Vitest + RTL tests | NOT AVAILABLE | Phase 3 — frontend init |
| Playwright E2E | NOT AVAILABLE | Phase 5 |
| WCAG compliance (browser-stage) | NOT AVAILABLE | Phase 3+ Playwright |
| Required component token refs in catalog | NOT IMPLEMENTED | Architecture change required |
| Responsive component token overrides | DOCUMENTED N/A | No responsive overrides in component-tokens.md currently |

---

## Skill Cooperation

See `structure/ai/skills/README.md` §Skill Cooperation for the full analysis.

**Brief summary:**
- **Frontend Design Skill** (`frontend-design:frontend-design`): Creative direction and aesthetic ideation. PCShop project constraints take precedence. This skill is a supplementary resource, not an authority.
- **Design System Skill** (`design-system`): Token resolution, contrast validation, design specification compliance. The react-component skill delegates design decisions to it.
- **React Component Skill** (`react-component`): React implementation, TypeScript contracts, component tests. Consumes outputs from the design-system skill.

The react-component skill should not duplicate the design-system skill's responsibilities. When both are active, the design-system skill handles token decisions; the react-component skill handles implementation decisions.

---

## Validation Commands

```
cd structure/design/tokens/validation
python3 token_resolver.py      # 0 fatal errors; now reports component token overrides
python3 validate_contrast.py   # 67 PASS, 0 FAIL, 0 TOKEN_ERROR (Step 26)
python3 test_validation.py     # 25/25 PASS (Step 26)
```

---

## Execution Record

Created: Step 26 (2026-12-02)
Smoke tests: `structure/ai/skills/react-component-smoke-test.md`
