# PCShop — AI Environment Inventory

**Version:** 1.5 (2026-12-02)
**Phase:** 2 — AI Development Environment (Steps 24–28)
**Status:** Steps 24–28 complete — Frontend Design plugin installed; three custom skills created; seven custom subagents created; skill instruction corrections applied; Steps 29–30 pending

---

## 1. Claude Code

| Item | Value |
|------|-------|
| Version | 2.1.145 (Claude Code) |
| Model | claude-sonnet-4-6 (session default) |
| Session environment | Interactive CLI |
| Working directory | `/home/max/IdeaProjects/pcshop` |

---

## 2. Root CLAUDE.md

| Item | Value |
|------|-------|
| File | `/home/max/IdeaProjects/pcshop/CLAUDE.md` |
| Status | Created — Step 23 (2026-12-02) |
| Lines | 159 |
| Size | 8 690 bytes |
| Auto-loaded | Yes — Claude Code loads CLAUDE.md automatically at session start |

---

## 3. `.claude` Directory

| File | Content |
|------|---------|
| `.claude/settings.local.json` | Enables `playwright` MCP server; allows `mcp__playwright__browser_resize` permission |
| `.claude/settings.json` | Project-level plugin enablement: `enabledPlugins: {"frontend-design@claude-plugins-official": true}` |
| `.claude/skills/design-system/SKILL.md` | Custom Design System Skill (project scope) — created Step 25 |
| `.claude/skills/design-system/references/context-map.md` | Context selection matrix for the skill |
| `.claude/skills/design-system/references/validation-workflow.md` | Validation execution guide |
| `.claude/skills/react-component/SKILL.md` | Custom React Component Skill (project scope) — created Step 26 |
| `.claude/skills/react-component/references/context-map.md` | Component task → context mapping |
| `.claude/skills/react-component/references/implementation-workflow.md` | Implementation steps and architecture rules |
| `.claude/skills/react-component/references/testing-workflow.md` | Testing strategy and execution guidance |
| `.claude/skills/visual-review/SKILL.md` | Custom Visual Review Skill (project scope) — created Step 27; corrected Step 28 |
| `.claude/skills/visual-review/references/context-map.md` | Review subject → minimum required context; component catalog corrected Step 28 |
| `.claude/skills/visual-review/references/review-criteria.md` | Component/page review checklists by subject type; domain component names corrected Step 28 |
| `.claude/skills/visual-review/references/deviation-report-template.md` | Structured deviation report format and field definitions |
| `.claude/agents/` | Seven custom subagent definitions — created Step 28 (session reload required) |

**Plugin configuration distinction:**
- **Installation scope (user):** Plugin files live at `~/.claude/plugins/` — installed per user, not version-controlled.
- **Project-level enablement:** `.claude/settings.json` with `enabledPlugins` controls which installed plugins are active for this project. This IS version-controlled.
- These are independent mechanisms. Installation without project enablement does not auto-activate the plugin for all projects.

No Claude Code hooks configured.

---

## 4. Installed Skills

### External Plugin Skills

| Step | Plugin | Skill identifier | Scope | Status |
|------|--------|-----------------|-------|--------|
| Step 24 | `frontend-design@claude-plugins-official` | `frontend-design:frontend-design` | User | **Installed** 2026-12-02 |

Installation location: `~/.claude/plugins/marketplaces/claude-plugins-official/plugins/frontend-design/`
License: Apache License 2.0
Authors: Prithvi Rajasekaran, Alexander Bricken (Anthropic)
Activation: Confirmed — appears in session system-reminder

Documentation: `structure/ai/skills/frontend-design.md`
Smoke test: `structure/ai/skills/frontend-design-smoke-test.md`

### Custom Project Skills

| Step | Skill | Location | Activation identifier | Status |
|------|-------|----------|-----------------------|--------|
| Step 25 | Design System Skill | `.claude/skills/design-system/SKILL.md` | `design-system` | **Active** — confirmed via `/design-system` invocation (Step 25) |
| Step 26 | React Component Skill | `.claude/skills/react-component/SKILL.md` | `react-component` | **Created** (session reload required to discover) |
| Step 27 | Visual Review Skill | `.claude/skills/visual-review/SKILL.md` | `visual-review` | **Created** (session reload required to discover) |

Skills are invoked via `/skill-name` or the `Skill` tool (`skill: "design-system"`) once discovered by Claude Code. Custom project skills use a simple identifier (not namespaced). They appear in the session system-reminder after a session started from this project root (or session reload after creation).

**Identifier format distinction:**
- Custom project skills: simple name, e.g., `design-system`, `react-component`
- External plugin skills: namespaced, e.g., `frontend-design:frontend-design`

Documentation: `structure/ai/skills/design-system.md`
Smoke test: `structure/ai/skills/design-system-smoke-test.md`

---

## 5. Custom Subagents

**Created — Step 28 (2026-12-02).** Session reload required before agents are discoverable.

Agent definition files are located in `.claude/agents/`.

| Agent file | Identifier | Responsibility | Status |
|-----------|-----------|----------------|--------|
| `.claude/agents/ui-designer.md` | `ui-designer` | Translate page specs into component-level design breakdowns | Created — pending reload |
| `.claude/agents/design-system-architect.md` | `design-system-architect` | Resolve tokens, verify cross-theme consistency, run validators | Created — pending reload |
| `.claude/agents/frontend-architect.md` | `frontend-architect` | Define implementation architecture and TypeScript contracts | Created — pending reload |
| `.claude/agents/frontend-developer.md` | `frontend-developer` | Implement authorized React components and pages | Created — pending reload |
| `.claude/agents/visual-reviewer.md` | `visual-reviewer` | Compare implementation against approved design references | Created — pending reload |
| `.claude/agents/code-reviewer.md` | `code-reviewer` | Review source code correctness and architectural compliance | Created — pending reload |
| `.claude/agents/qa-engineer.md` | `qa-engineer` | Derive test scenarios, run authorized tests | Created — pending reload |

Documentation: `structure/ai/agents/README.md`, `structure/ai/agents/agent-matrix.md`, `structure/ai/agents/handoff-contract.md`, `structure/ai/agents/smoke-tests.md`

**Activation note:** Agent files exist. Discovery and invocation via the Agent tool require a session reload. Manual-equivalent smoke tests for all 7 agents are recorded in `structure/ai/agents/smoke-tests.md`. Confirmed invocation evidence will be added in Step 29 or the next verification step.

---

## 6. MCP Configuration

**Configuration file:** `/home/max/IdeaProjects/pcshop/.mcp.json`

```json
{
  "mcpServers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@playwright/mcp@latest", "--browser", "firefox"],
      "env": {}
    }
  }
}
```

**Enabled in:** `.claude/settings.local.json` — `enabledMcpjsonServers: ["playwright"]`

---

## 7. Playwright MCP

| Item | Value |
|------|-------|
| Configuration | `--browser firefox` |
| Browser binary | `~/.cache/ms-playwright/firefox-1572` (installed) |
| MCP server enabled | Yes (via settings.local.json) |
| Actual browser launch | **UNVERIFIED** — scheduled for Step 29 |
| Documentation | `structure/ai/mcp/playwright.md` |

**Note:** The Playwright MCP server is configured and the browser binary is installed, but no
actual browser launch has been executed and verified in a Claude Code session. This is technical
debt TD-04. Verification is scheduled for Step 29.

---

## 8. Deterministic Validation Tools

### Token Resolver

| Item | Value |
|------|-------|
| File | `structure/design/tokens/validation/token_resolver.py` |
| Language | Python 3 (stdlib only, no external dependencies) |
| Last run | 2026-12-02 (prompt25) |
| Result | Exit 0 — 159 primitives, 91 required semantic, 11 component tokens, 0 fatal errors |
| Validates | Required semantic tokens (91); var() resolution chains; circular refs; duplicate declarations; mandatory pair token-name synchronization |
| TD-01 | **RESOLVED (Step 25)** — `validate_pairs_by_token_name()` runs by default; checks fg_token/bg_token against resolved values; fatal categories STALE_FG, STALE_BG, MISSING_TOKEN added |
| TD-02 | **IMPROVED (Step 26)** — `extract_component_theme_overrides()` added; 9 theme override entries now detected and reported; `validate_component_tokens()` validates defaults + overrides + rejected list |

### Contrast Validator

| Item | Value |
|------|-------|
| File | `structure/design/tokens/validation/validate_contrast.py` |
| Language | Python 3 (stdlib only) |
| Input | `structure/design/tokens/validation/pairs.json` (87 pairs) |
| Last run | 2026-12-02 (prompt25) |
| Result | 67 PASS, 0 FAIL, 13 ADVISORY_FAIL, 7 IMPL_VERIFY |
| Coverage | Mandatory solid-color pairs only. Browser-dependent checks (gradients, overlays, shadows) are IMPL_VERIFY — not covered (TD-03). |
| Correct command | `python3 validate_contrast.py` (default) or `python3 validate_contrast.py --input pairs.json` |
| Token resolution | Mandatory pairs resolved from named tokens via token_resolver.py (Step 26). Stored hex in pairs.json is a staleness snapshot only. TOKEN_ERROR is fatal. |

### Automated Validation Tests

| Item | Value |
|------|-------|
| File | `structure/design/tokens/validation/test_validation.py` |
| Framework | Python unittest |
| Tests | 25 (19 from Step 25 + 6 CLI tests from Step 26) |
| Last run | 2026-12-02 — 25/25 PASS |
| Coverage | Token resolution, error detection, component tokens, contrast calculation, pair validation, regression, CLI exit codes |

### Backend Tests

| Item | Value |
|------|-------|
| Command | `cd backend && npm test` |
| Framework | Vitest |
| Type | Integration tests (against real PostgreSQL via Docker) |
| Scope | products, categories, productTypes endpoints |
| Status | Implemented and passing (Phase 2 backend complete) |

---

## 9. Frontend (Not Yet Initialized)

The `frontend/` directory is empty. No `package.json`, no `node_modules`, no source files.

Frontend initialization begins in Phase 3 (Roadmap Phase 3 — Frontend Foundation).
Prerequisites: Phase 2 Steps 23–30 must be complete.

**Planned frontend tooling (not yet installed):**
- Vite + React + TypeScript
- TailwindCSS 3.4.x (approved in Phase 1)
- Zustand, TanStack Query, Axios
- Vitest + React Testing Library
- Playwright (E2E + visual regression)