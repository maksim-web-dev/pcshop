# PCShop — Context Engineering Strategy

**Version:** 1.5 (2026-12-02)
**Phase:** 2 — AI Development Environment (Steps 24–30)

---

## 1. Purpose of CLAUDE.md

`CLAUDE.md` at the project root is loaded automatically by Claude Code at the start of every
session. It provides persistent context that every task needs regardless of scope:

- Project identity and current phase
- Repository navigation (which directory contains what)
- Source-of-truth hierarchy (which document wins in a conflict)
- Core architectural rules (single codebase, CSS-token-first, no hardcoded values)
- Development conventions (TypeScript, React, styling, testing)
- Context-loading rules (what to load for each task type)
- Validation commands (what to run, what output means)
- Scope and approval boundaries (what not to do)

CLAUDE.md is intentionally concise. It does not duplicate the content of specifications.
It points to them.

---

## 2. Persistent Context vs Task-Specific Context

| Type | Loaded | Contains |
|------|--------|---------|
| Persistent | Every session automatically | Project overview, navigation, rules, boundaries |
| Task-specific | Only for the relevant task | Specs, token files, component definitions, design guidance |

Persistent context stays small so the useful working context window is preserved for task content.

Task-specific context is loaded explicitly per task. Skills and subagent prompts specify exactly
which files to load.

---

## 3. Minimal Context-Loading Principles

**Load only what the task needs.** The PCShop design system has ~50 specification files.
No task needs all of them. Loading everything saturates the context window with irrelevant detail
and degrades AI output quality.

**Load at the most specific level.** For a single component task, load one catalog file + one
token file. Not all 5 catalog files and all 3 theme files.

**Stop at the first relevant authority.** If the page spec answers the question, stop. Do not
also load the design guidance, the stitch HTML, and the design system spec for the same question.

**Never load Stitch HTML as source code.** Stitch exports are visual reference only.
`approved-design-guidance.md` files are the normalized, corrected references.

---

## 4. Progressive Disclosure of Project Knowledge

A new Claude Code session starts with CLAUDE.md only. Additional context is loaded as needed:

```
Session start: CLAUDE.md loaded automatically
  │
  ├── Backend task? → load plan_backend.md + relevant backend/src/ files
  │
  ├── Component task? → load one catalog .md + semantic-tokens.md + one theme .md
  │
  ├── Page implementation? → load pages/{page}.md + approved-design-guidance + design-system.md
  │
  ├── Token task? → load semantic-tokens.md + affected theme file(s) only
  │
  ├── Responsive task? → load responsive-design.md + component spec + page spec
  │
  └── AI workflow task? → load plan_ai_workflow.md + structure/ai/ docs
```

Each skill or subagent prompt includes explicit file-loading instructions for its task type.

---

## 5. Relevant Context Selection

When selecting context for a task, ask:
1. What is the authoritative source for this decision? (See source-of-truth hierarchy in `design-system.md §2`)
2. Which files contain the specific information needed?
3. Is there a more specific file than the general one? (Use `approved-design-guidance.md` over `DESIGN.md`)
4. What is the minimum set that answers the task fully?

---

## 6. Avoiding Duplicated Instructions

CLAUDE.md references specs by path, it does not embed them. If a rule exists in a spec,
CLAUDE.md points to it, not duplicates it.

Skills and subagent prompts reference CLAUDE.md conventions rather than re-defining them.

If a convention changes, it changes in one place only.

---

## 7. Avoiding Outdated Instructions

Each specification file has a version header and status. When a file is updated:
1. Update the version number and status in the file header.
2. Update `structure/progress.md` with the change.
3. If CLAUDE.md referenced the old behavior, update CLAUDE.md.

Stale instructions are worse than no instructions. When in doubt, check the file headers for
the most recent version.

---

## 8. Source-of-Truth Conflict Resolution

When two sources disagree, follow the priority order in `design-system.md §2`.
Never choose silently — report the conflict in the task result or PR description.

Common conflict patterns:
- Stitch HTML shows value X; `approved-design-guidance.md` says value Y → use Y
- Token file shows value A; contrast validation script reports it fails → use the corrected value
- Backend returns field `foo`; design spec shows `bar` → use `foo`, report mismatch

---

## 9. Context Selection for Future Skills

Each skill prompt should specify:
- Which files to load at skill invocation
- Which files are conditionally relevant (load if X applies)
- Which files to never load (e.g., all Stitch HTML exports)

Skills are defined in `structure/steps/phase02-ai_development_environment/`.

---

## 10. Context Selection for Future Subagents

Each subagent has a narrow responsibility. Its context is scoped to that responsibility:

| Subagent | Load |
|----------|------|
| UI Designer | Page spec + design-guidance (page × theme) + design-system.md |
| Design System Architect | semantic-tokens.md + affected theme files + component spec |
| Frontend Architect | Page spec + plan_frontend.md + existing component files |
| Frontend Developer | Implementation plan from architect + CLAUDE.md conventions |
| Visual Reviewer | approved-design-guidance + screenshot from Playwright |
| Code Reviewer | Diff of changed files + CLAUDE.md conventions |
| QA Engineer | Page implementation + plan_frontend_testing.md |

Subagents are defined in Step 28.

---

## 11. Task-to-Context Matrix

### 1. Backend Development

| Field | Content |
|-------|---------|
| Required | `structure/plan_backend.md`, `structure/project.md` (CONTRACT section), relevant `backend/src/` files |
| Optional | `backend/tests/` (for understanding existing test patterns) |
| Source files | `backend/src/routes/`, `backend/src/services/`, `backend/src/repositories/`, `backend/prisma/schema.prisma` |
| Design artifacts | None |
| Validation | `cd backend && npm test` (Vitest integration tests) |
| Do NOT load | Any frontend or design files |

### 2. Frontend Foundation

| Field | Content |
|-------|---------|
| Required | `structure/plan_frontend.md`, `structure/design/design-system.md`, `structure/design/tokens/semantic-tokens.md`, one theme token file |
| Optional | `structure/design/tokens/tailwind-mapping.md` |
| Source files | `frontend/` (empty until Phase 3) |
| Design artifacts | `structure/design/tokens/` |
| Validation | TypeScript compile: `cd frontend && npx tsc --noEmit` |
| Do NOT load | All 9 approved-design-guidance files; all Stitch HTML |

### 3. React Component Implementation

| Field | Content |
|-------|---------|
| Required | One component catalog file (e.g., `ui-primitives.md`), `semantic-tokens.md`, one theme token file |
| Optional | `component-states.md`, `component-variants.md` if relevant |
| Source files | Existing component in `frontend/src/components/ui/` |
| Design artifacts | Per-theme token file |
| Validation | `cd frontend && npm test` (Vitest + RTL for the component) |
| Do NOT load | All 5 catalog files; all 3 theme files; all 9 design guidance files |

### 4. Page Implementation

| Field | Content |
|-------|---------|
| Required | `design/pages/{page}.md`, `design/stitch/{page}/{theme}/approved-design-guidance.md`, `design/design-system.md`, `design/tokens/semantic-tokens.md`, one theme token file |
| Optional | `responsive-design.md`, `responsive-component-matrix.md` |
| Source files | `frontend/src/pages/{Page}.tsx`, relevant hooks and services |
| Design artifacts | Approved design guidance for the specific page × theme |
| Validation | Playwright screenshot at 390/768/1440px per theme |
| Do NOT load | Approved guidance for other pages; other themes unless comparing |

### 5. Theme Token Changes

| Field | Content |
|-------|---------|
| Required | `design/tokens/semantic-tokens.md`, affected theme token file(s) |
| Optional | `design/tokens/contrast-validation.md` |
| Source files | `design/tokens/validation/pairs.json`, `design/tokens/validation/token_resolver.py` |
| Design artifacts | Affected theme file |
| Validation | Run `token_resolver.py` and `validate_contrast.py` — both must exit 0 |
| Do NOT load | All Stitch HTML; unaffected theme files |

### 6. Visual Review

| Field | Content |
|-------|---------|
| Required | `design/stitch/{page}/{theme}/approved-design-guidance.md`, Playwright screenshot |
| Optional | `design/pages/{page}.md` for behavioral requirements |
| Source files | Running frontend dev server via Playwright MCP |
| Design artifacts | Specific approved design guidance for page × theme × viewport |
| Validation | Side-by-side comparison; structured deviation report |
| Do NOT load | Token spec files; other pages' guidance; Stitch HTML |

### 7. Accessibility Review

| Field | Content |
|-------|---------|
| Required | `design/design-system.md §6`, `component-states.md` |
| Optional | `design/tokens/contrast-validation.md` |
| Source files | Running app via Playwright MCP + axe-core |
| Design artifacts | None (browser is ground truth) |
| Validation | axe-core in-browser; Playwright Tab-key navigation; manual NVDA/VoiceOver |
| Do NOT load | Stitch HTML; visual design guidance files |

### 8. Responsive Review

| Field | Content |
|-------|---------|
| Required | `design/responsive-design.md`, `design/responsive-component-matrix.md` |
| Optional | `design/pages/{page}.md` for page-level responsive requirements |
| Source files | Running app via Playwright MCP at 390/768/1440px |
| Design artifacts | Responsive spec |
| Validation | Playwright screenshots at all 3 viewports per theme |
| Do NOT load | All 9 approved-design-guidance files; Stitch HTML |

### 9. Test Implementation

| Field | Content |
|-------|---------|
| Required | `structure/plan_frontend_testing.md`, component or page being tested |
| Optional | `design/pages/{page}.md` for behavior requirements |
| Source files | Test file being created; component/hook being tested |
| Design artifacts | None (tests verify implemented behavior, not design) |
| Validation | `cd frontend && npm test` to confirm tests pass |
| Do NOT load | Design guidance files; token files |

### 10. AI Skill Creation

| Field | Content |
|-------|---------|
| Required | `structure/plan_ai_workflow.md`, `structure/ai/context-engineering.md`, this matrix |
| Optional | The spec files the skill will load at runtime; `structure/ai/skills/README.md` |
| Source files | Custom project skills: `.claude/skills/<skill-name>/SKILL.md` (project scope). External plugin skills: `~/.claude/plugins/` (user scope, managed by plugin system). Skill documentation: `structure/ai/skills/`. Historical execution records: `structure/steps/phase02-ai_development_environment/`. |
| Design artifacts | None |
| Validation | Dry-run the skill with a sample task; record result in `structure/steps/phase02-ai_development_environment/result{NN}.md` |
| Do NOT load | Backend source code; Stitch exports |

**Skill location clarification:**
- `structure/steps/phase02-ai_development_environment/` — historical execution records (prompts and results). NOT where skills live.
- `.claude/skills/` — repository-local custom skill SKILL.md files (project scope). Created in Steps 25–27.
- `~/.claude/plugins/` — external plugin skill files (user scope, managed by `/plugin install`). Do not version-control.
- `structure/ai/skills/` — documentation about skills (this project's documentation layer). Version-controlled.

### 11. Subagent Creation

| Field | Content |
|-------|---------|
| Required | `structure/plan_ai_workflow.md` §"Agent Roles", this context matrix for the agent's role |
| Optional | CLAUDE.md for conventions the agent must follow |
| Source files | `structure/steps/phase02-ai_development_environment/` |
| Design artifacts | None |
| Validation | Test the agent on a narrow task |
| Do NOT load | All specification files at once |

### 12. Multi-Agent Orchestration

| Field | Content |
|-------|---------|
| Required | `structure/plan_ai_workflow.md` §"Multi-Agent Orchestration", `structure/ai/environment.md` |
| Optional | Individual agent specs |
| Source files | Completed agent definitions from Step 28 |
| Design artifacts | None |
| Validation | End-to-end orchestration run on a test page |
| Do NOT load | All design documentation |

---

## 12. Skill Taxonomy Clarification (Steps 24–25)

The five planned skills in `plan_ai_workflow.md` are of different types:

| Skill | Type | Location when installed | Step |
|-------|------|------------------------|------|
| Frontend Design Skill | External Anthropic plugin | `~/.claude/plugins/` (user scope) | 24 — **INSTALLED** |
| Design System Skill | Custom project skill | `.claude/skills/design-system/SKILL.md` | 25 — **CREATED** (session reload required to discover) |
| React Component Skill | Custom project skill | `.claude/skills/react-component/SKILL.md` | 26 — **CREATED** (corrected Step 28; session reload required) |
| Visual Review Skill | Custom project skill | `.claude/skills/visual-review/SKILL.md` | 27 — **CREATED** (corrected Step 28; session reload required) |
| Implement Page Skill | Custom project skill | `.claude/skills/implement-page/SKILL.md` | 30 — **CREATED** (auto-discovered in Step 30 session) |

**Validation availability for design-system skill:**
- Token resolver: `python3 token_resolver.py` — exits 0, 11 component tokens
- Contrast validator: `python3 validate_contrast.py` — 67 PASS, 0 FAIL, 13 ADVISORY, 7 IMPL_VERIFY
- Automated tests: `python3 test_validation.py` — 25/25 PASS (19 from Step 25 + 6 CLI from Step 26)

**Step 28:** Seven custom subagents created in `.claude/agents/`. See `structure/ai/agents/` for documentation.

**Step 29:** Playwright MCP browser launch verified. All 7 subagents confirmed discovered and invoked in a live session. `tools:` frontmatter added to all 7 agent definitions. Firefox updated from v1572 to v1578. `.mcp.json` pinned to `@playwright/mcp@0.0.86` with `--headless` flag. Key finding: subagent permission isolation — session-level Bash and MCP permissions do NOT propagate to subagents (TD-04b open). See `structure/ai/mcp/smoke-test/` for full evidence.

**Step 30:** TD-04b resolved — foreground subagent Bash and MCP access confirmed with explicit allow entries in `settings.local.json`. `implement-page` orchestration skill created. WORKFLOW-SMOKE-A (Button — small-component, 5 agent invocations, correction loop PASS) and WORKFLOW-SMOKE-B (CatalogPage — full-page, planning-only, all 7 agents, architecture plan + test plan produced) executed. Browser handoff smoke test CONFIRMED [mediated: orchestrator → visual-reviewer]. Phase 2 closure pending project owner approval. See `structure/ai/phase02-summary.md` for full summary.

---

## 13. Planned Validation Commands — Availability Note

The following validation commands in `CLAUDE.md` are NOT yet available because the frontend
has not been initialized:

| Command | Status | Available when |
|---------|--------|---------------|
| `cd frontend && npx tsc --noEmit` | NOT AVAILABLE | After Phase 3 frontend initialization |
| `cd frontend && npm test` | NOT AVAILABLE | After Phase 3 frontend initialization |
| `cd backend && npm test` | AVAILABLE | Backend is complete |
| `cd structure/design/tokens/validation && python3 token_resolver.py` | AVAILABLE | Python 3 stdlib only |
| `cd structure/design/tokens/validation && python3 validate_contrast.py pairs.json` | AVAILABLE | Python 3 stdlib only |

Do not attempt to run frontend validation commands before `frontend/package.json` exists.