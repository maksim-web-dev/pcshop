# PCShop — AI Environment Inventory

**Version:** 1.1 (2026-12-02)
**Phase:** 2 — AI Development Environment (Step 24)
**Status:** Step 24 complete — Frontend Design plugin installed; Steps 25–30 pending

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

The following custom skills are planned. NOT installed yet.

| Step | Skill | Location when created | Status |
|------|-------|-----------------------|--------|
| Step 25 | Design System Skill | `.claude/skills/design-system/SKILL.md` | Pending |
| Step 26 | React Component Skill | `.claude/skills/react-component/SKILL.md` | Pending |
| Step 27 | Visual Review Skill | `.claude/skills/visual-review/SKILL.md` | Pending |

Do not create these skills until the corresponding step is explicitly instructed.

Skills are invoked via the `Skill` tool or as slash commands once discovered by Claude Code.

---

## 5. Custom Subagents

**None configured yet.**

The following subagents are planned for Step 28:

| Subagent | Responsibility |
|----------|---------------|
| UI Designer Agent | Translate design specs into implementation briefs |
| Design System Architect Agent | Token consistency and completeness |
| Frontend Architect Agent | Component structure and hook wiring plan |
| Frontend Developer Agent | Implement pages and components |
| Visual Reviewer Agent | Compare screenshots against approved designs |
| Code Reviewer Agent | Verify conventions, TypeScript, token usage |
| QA Engineer Agent | Playwright E2E and visual regression tests |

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
| Last run | 2026-12-02 (prompt22) |
| Result | Exit 0 — 91/91 required tokens, 0 fatal errors |
| Validates | 91 required semantic tokens across 3 themes; var() resolution chains; circular refs |
| Technical debt | TD-01: validates by resolved hex value, not by token name. TD-02: component tokens not covered. |

### Contrast Validator

| Item | Value |
|------|-------|
| File | `structure/design/tokens/validation/validate_contrast.py` |
| Language | Python 3 (stdlib only) |
| Input | `structure/design/tokens/validation/pairs.json` (87 pairs) |
| Last run | 2026-12-02 (prompt22) |
| Result | 67 PASS, 0 FAIL, 13 ADVISORY_FAIL, 7 IMPL_VERIFY |
| Coverage | Mandatory solid-color pairs only. Browser-dependent checks (gradients, overlays, shadows) are IMPL_VERIFY — not covered. |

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