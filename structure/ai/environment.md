# PCShop — AI Environment Inventory

**Version:** 1.7 (2026-12-02)
**Phase:** 2 — AI Development Environment (Steps 24–30)
**Status:** Steps 24–30 complete — Frontend Design plugin installed; four custom skills active/discovered; seven custom subagents discovered and invoked; `tools:` frontmatter added to all agents; Playwright MCP verified (main session + foreground subagents); multi-agent workflow smoke-tested (WORKFLOW-SMOKE-A, WORKFLOW-SMOKE-B, browser handoff); Phase 2 closure pending project owner approval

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
| `.claude/skills/implement-page/SKILL.md` | Implement Page Orchestration Skill — created Step 30; auto-discovered in Step 30 session |
| `.claude/skills/implement-page/references/routing.md` | Task classification and agent selection rules |
| `.claude/skills/implement-page/references/execution-workflow.md` | 14-stage execution sequence, fallback model, provenance labeling |
| `.claude/skills/implement-page/references/quality-gates.md` | 5 quality gates and human approval boundaries |
| `.claude/skills/implement-page/references/handoff-examples.md` | 4 concrete agent handoff examples |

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
| Step 26 | React Component Skill | `.claude/skills/react-component/SKILL.md` | `react-component` | **Discovered** — SKILL.md read by agents; explicit `/react-component` invocation not yet recorded |
| Step 27 | Visual Review Skill | `.claude/skills/visual-review/SKILL.md` | `visual-review` | **Discovered** — SKILL.md read by agents; explicit `/visual-review` invocation not yet recorded |
| Step 30 | Implement Page Skill | `.claude/skills/implement-page/SKILL.md` | `implement-page` | **Discovered** — appeared in system-reminder after creation; explicit `/implement-page` invocation not yet recorded |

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
| `.claude/agents/ui-designer.md` | `ui-designer` | Translate page specs into component-level design breakdowns | **Active** — discovered + invoked Step 29 |
| `.claude/agents/design-system-architect.md` | `design-system-architect` | Resolve tokens, verify cross-theme consistency, run validators | **Active** — discovered + invoked Step 29 (Bash blocked in subagent context) |
| `.claude/agents/frontend-architect.md` | `frontend-architect` | Define implementation architecture and TypeScript contracts | **Active** — discovered + invoked Step 29 |
| `.claude/agents/frontend-developer.md` | `frontend-developer` | Implement authorized React components and pages | **Active** — discovered + invoked Step 29 |
| `.claude/agents/visual-reviewer.md` | `visual-reviewer` | Compare implementation against approved design references | **Active** — discovered + invoked Step 29 (MCP browser blocked in subagent context) |
| `.claude/agents/code-reviewer.md` | `code-reviewer` | Review source code correctness and architectural compliance | **Active** — discovered + invoked Step 29 |
| `.claude/agents/qa-engineer.md` | `qa-engineer` | Derive test scenarios, run authorized tests | **Active** — discovered + invoked Step 29 |

**Step 29 addition:** `tools:` frontmatter field added to all 7 agent definitions specifying exact tool lists. `visual-reviewer` tools list includes 11 Playwright MCP tool identifiers.

Documentation: `structure/ai/agents/README.md`, `structure/ai/agents/agent-matrix.md`, `structure/ai/agents/handoff-contract.md`, `structure/ai/agents/smoke-tests.md`

**Permission finding (Step 29/30):** Explicit allow entries in `settings.local.json` DO propagate to foreground subagents. TD-04b resolved — both Bash validators and MCP browser tools auto-approved in foreground subagent context. See `structure/ai/agents/README.md §Subagent Permission Isolation` for details.

---

## 6. MCP Configuration

**Configuration file:** `/home/max/IdeaProjects/pcshop/.mcp.json`

```json
{
  "mcpServers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@playwright/mcp@0.0.86", "--browser", "firefox", "--headless"],
      "env": {}
    }
  }
}
```

**Changes in Step 29:** `@latest` → `@0.0.86` (pinned), `--headless` added. Session restart required for headless flag to take effect.

**Enabled in:** `.claude/settings.local.json` — `enabledMcpjsonServers: ["playwright"]`

---

## 7. Playwright MCP

| Item | Value |
|------|-------|
| Configuration | `--browser firefox --headless` (headless added Step 29) |
| Browser binary | `~/.cache/ms-playwright/firefox-1578` (updated Step 29; firefox 159.0) |
| Package | `@playwright/mcp@0.0.86` (pinned Step 29) |
| Playwright-core | 1.66.0-alpha-2026-11-18 |
| MCP server enabled | Yes (via settings.local.json) |
| Actual browser launch | **VERIFIED** — Step 29 (2026-12-02); 5 screenshots captured, 0 console errors |
| Main session tools verified | 17 tool calls executed — navigate, snapshot, click, type, resize, screenshot, console_messages, close |
| Subagent MCP access | **RESOLVED** — TD-04b resolved Step 30 pre-task; foreground subagent auto-approved, screenshot confirmed on disk |
| Documentation | `structure/ai/mcp/playwright.md` |
| Smoke-test evidence | `structure/ai/mcp/smoke-test/` (README, results.md, tool-evidence.md, 5 screenshots) |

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

## 9. Frontend (Phase 3 — Steps 31–35 complete)

Frontend initialized and partially implemented. Steps 31–35 complete as of 2026-12-03.

| Item | Value |
|------|-------|
| Vite | 5.4.21 |
| React | 18.3.1 |
| TypeScript | 5.9.3 (strict) |
| TailwindCSS | 3.4.19 |
| Vitest | 2.1.9 |
| @testing-library/react | 16.3.3 |
| @playwright/test | 1.65.2 |
| zustand | 5.1.0 |
| @tanstack/react-query | 5.108.4 |
| axios | 1.22.0 |
| react-router-dom | 6.30.6 |

**Step 31:** Vite + React + TS + Tailwind initialized. tsc ✓ · eslint ✓ · vitest 2/2 ✓ · vite build ✓

**Step 32:** Design token system implemented. 5 CSS token files (primitives, professional, premium, gaming, component-tokens); tailwind.config.ts, index.css, fonts integrated; TokenPreview dev page; 12/12 E2E + 2/2 unit tests pass.

**Step 33:** React Router v6 + TanStack Query + Axios base configured. 4 pages lazy-loaded (HomePage, CatalogPage, ProductDetailPage, NotFoundPage). themeStore, cartStore; API services; hooks (useProducts, useCategories, useProductTypes, useParameterValues, useProduct). 46/46 unit tests pass.

**Step 34:** CatalogPage URL state management. `catalogUrl.ts` (parse/serialize/apply), `CatalogState` type, `useCatalogState` hook. `useCatalog` hook with TanStack Query integration. E2E: api-inspector request interception tests. 136/136 unit tests pass, 65/65 E2E pass.

**Step 35:** Step 34 corrections + Custom Component Showcase. `normalizeProductFilters.ts`, `isValidUuid.ts`, `buildBaseUrl()`, limit set validation. Showcase: dev-only routes, 43-component registry, ThemeSwitcher scenarios, three-theme comparison, viewport controls. 203/203 unit tests pass, 71/71 E2E pass.