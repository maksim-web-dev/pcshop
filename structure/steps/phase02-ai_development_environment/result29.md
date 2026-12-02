# Result 29 — Playwright MCP and Agent Runtime Validation

**Task:** 2.7
**Date:** 2026-12-02
**Phase:** 2 — AI Development Environment
**Status:** ✅ Complete

---

## Summary

Task 2.7 had two top-level goals: (1) fix the Step 28 omission of `tools:` frontmatter in agent definitions, and (2) verify that the Playwright MCP browser actually launches and that all 7 custom subagents can be discovered and invoked. Both goals are met. One new technical debt item (TD-04b) was identified and documented.

---

## Pre-Task: Code Reviewer Subagent Delegation (prompt29_prepare)

Before the main task, the code-reviewer subagent was delegated a CLAUDE.md architectural review via the Agent tool. This served as the first confirmed subagent invocation of the session.

| Item | Result |
|------|--------|
| Subagent discovered | ✅ |
| Subagent invoked | ✅ |
| Returned expected output | ✅ — 2 findings (isActive handling, aria-disabled suppression) |

---

## Step 1 — CLAUDE.md Review

Code Reviewer findings on CLAUDE.md review:

| # | Finding | Severity | Resolution |
|---|---------|----------|-----------|
| 1 | `isActive: false` handling — mentioned in CLAUDE.md but not reinforced in context-loading rules | minor | Acceptable as-is — CLAUDE.md correctly states the rule; no change needed |
| 2 | No explicit cross-reference to agent-matrix.md from CLAUDE.md | cosmetic | Not added — CLAUDE.md is intentionally navigation-only |

Result: No CLAUDE.md changes required.

---

## Step 2 — Agent tools: Frontmatter

`tools:` YAML frontmatter field added to all 7 agent definition files.

**Format confirmed:** Comma-separated inline list in YAML frontmatter, matching Claude Code 2.1.145 subagent spec.

| Agent | tools: value |
|-------|-------------|
| `ui-designer` | `Read, Glob, Grep, LS` |
| `design-system-architect` | `Read, Glob, Grep, LS, Bash` |
| `frontend-architect` | `Read, Glob, Grep, LS` |
| `frontend-developer` | `Read, Write, Edit, Bash, Glob, Grep, LS` |
| `visual-reviewer` | `Read, Glob, Grep, LS, mcp__playwright__browser_navigate, mcp__playwright__browser_snapshot, mcp__playwright__browser_take_screenshot, mcp__playwright__browser_resize, mcp__playwright__browser_find, mcp__playwright__browser_console_messages, mcp__playwright__browser_close, mcp__playwright__browser_tabs, mcp__playwright__browser_wait_for, mcp__playwright__browser_evaluate, mcp__playwright__browser_hover, mcp__playwright__browser_click` |
| `code-reviewer` | `Read, Glob, Grep, LS` |
| `qa-engineer` | `Read, Write, Edit, Bash, Glob, Grep, LS` |

`browser_run_code_unsafe` explicitly excluded from visual-reviewer.

---

## Step 3 — Documentation Corrections Applied

| File | Correction |
|------|-----------|
| `structure/ai/agents/agent-matrix.md` | Corrected headless note (was implied; now explicit); corrected subagent permission limitation entries |
| `structure/ai/agents/smoke-tests.md` | Updated terminology: "manual-equivalent" vs "actual invocation"; corrected viewport/breakpoint distinction; ProductGrid 4-col is CatalogPage-specific only |
| `structure/ai/mcp/playwright.md` | Added headless note section |

---

## Step 4 — Playwright MCP Configuration Update

**Changes to `.mcp.json`:**

| Change | Before | After |
|--------|--------|-------|
| Package version | `@playwright/mcp@latest` | `@playwright/mcp@0.0.86` |
| Headless flag | (absent) | `--headless` |

**Reason for pinning:** `@latest` resolved to the same version at the time, but pinning ensures reproducible MCP server behavior across machines and sessions.

**Headless note:** `--headless` requires a session restart to take effect. This flag prevents browser windows appearing on headless CI systems.

---

## Step 5 — Firefox Browser Update

| Item | Before | After |
|------|--------|-------|
| Firefox version | v1572 | v1578 |
| Binary path | `~/.cache/ms-playwright/firefox-1572` | `~/.cache/ms-playwright/firefox-1578` |

**Reason:** `@playwright/mcp@0.0.86` bundles playwright-core 1.66.0-alpha-2026-11-18, which requires Firefox v1578. The previous v1572 was required by an older `@latest` resolution. The old binary remains and can be removed if disk space is needed.

**Install command used:**
```bash
node ~/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/cli.js install firefox
```

---

## Step 6 — MCP Tool Discovery

25 tool identifiers confirmed from the deferred tool registry (system-reminder) in the Step 29 session. All identifiers follow the `mcp__playwright__browser_<action>` naming convention.

Selected identifiers:
- `mcp__playwright__browser_navigate`
- `mcp__playwright__browser_snapshot`
- `mcp__playwright__browser_take_screenshot`
- `mcp__playwright__browser_resize`
- `mcp__playwright__browser_click`
- `mcp__playwright__browser_type`
- `mcp__playwright__browser_evaluate`
- `mcp__playwright__browser_console_messages`
- `mcp__playwright__browser_close`

Full list: `structure/ai/mcp/smoke-test/tool-evidence.md`

---

## Step 7 — Smoke-Test Fixture

**File created:** `structure/ai/mcp/smoke-test/index.html`

Plain HTML fixture — no React, no external dependencies. Served locally via Python HTTP server on port 18765.

Features:
- Three CSS themes (professional default, premium, gaming) switchable via buttons with `aria-pressed`
- Counter with Increment button (tests click + DOM state)
- Text input with live display (tests type + keyboard input)
- Responsive layout (480px breakpoint)
- Visible focus indicators

---

## Step 8 — Browser Smoke Tests (Tests A–I)

**Server:** `python3 -m http.server 18765` (port confirmed by user to remain running)

| Test | Action | Result |
|------|--------|--------|
| A — Navigate | `browser_navigate` to http://127.0.0.1:18765/ | ✅ PASS — title: "PCShop MCP Smoke Test" |
| B — Accessibility tree | `browser_snapshot` | ✅ PASS — full tree returned |
| C — Click interaction | Click Increment button (counter 0→1) | ✅ PASS |
| D — Type interaction | Type "PCShop MCP verification" into input | ✅ PASS |
| E — Theme switching | Click Gaming, Premium, Professional buttons | ✅ PASS — `data-theme` updated |
| F — Viewport 390px | `browser_resize` + screenshot | ✅ PASS — `professional-390.png` 390×844 |
| G — Viewport 768px | `browser_resize` + screenshot | ✅ PASS — `professional-768.png` 768×1024 |
| H — Viewport 1440px | `browser_resize` + screenshot (all 3 themes) | ✅ PASS — 3 PNGs at 1440×900 |
| I — Console messages | `browser_console_messages` (level: warning) | ✅ PASS — 0 errors, 0 warnings |

**Screenshots captured:** 5 PNG files at `structure/ai/mcp/smoke-test/screenshots/`

---

## Step 9 — Skill Invocation Verification

Custom project skills verified active in Step 29 session (after session reload required by `.mcp.json` changes):

| Skill | Verification |
|-------|-------------|
| `design-system` | Used by design-system-architect subagent in Test B |
| `react-component` | Used by frontend-architect + frontend-developer subagents |
| `visual-review` | Available to visual-reviewer subagent (Mode A confirmed) |

---

## Step 10 — Subagent Discovery and Invocation (Tests A–G)

All 7 subagents invoked via `Agent({ subagent_type: "...", ... })` tool calls in the Step 29 session.

| Agent | Invoked | Completed | Limitation |
|-------|---------|-----------|-----------|
| `ui-designer` | ✅ | ✅ | None |
| `design-system-architect` | ✅ | Partial | Bash blocked in subagent context |
| `frontend-architect` | ✅ | ✅ | None |
| `frontend-developer` | ✅ | ✅ | None |
| `visual-reviewer` | ✅ | Blocked | MCP browser blocked in subagent context |
| `code-reviewer` | ✅ | ✅ | None |
| `qa-engineer` | ✅ | ✅ | None |

**Context isolation confirmed:** Each agent started without conversation history. `code-reviewer` correctly identified 2 findings evidence-based. `visual-reviewer` correctly reported the permission gate blocking rather than fabricating browser results.

---

## Step 11 — Subagent Permission Isolation Finding (TD-04b)

This is the key new finding from Step 29.

**Root cause:** Claude Code loads `settings.local.json` at session start. Session-level permission allowlist (allow rules for Bash, MCP tools) applies to the main session. Background subagents are separate processes that do NOT inherit the parent session's permission state.

**Two categories blocked:**

| Category | Affected agent | Blocked tool | Root cause |
|----------|---------------|--------------|-----------|
| Bash execution | `design-system-architect` | `Bash(python3 ...)` | Session Bash pattern not propagated |
| MCP browser tools | `visual-reviewer` | `mcp__playwright__browser_navigate` | Session MCP permission not propagated |

**`tools:` frontmatter vs. permission system:**
- `tools:` field restricts which tool *categories* are offered to the agent (enforced at tool-offering layer).
- Claude Code permission system applies on top — specific tool calls are still subject to `allow`/`deny` rules from `settings.local.json` even if the tool is listed in `tools:` frontmatter.
- These are independent mechanisms. Listing a tool in `tools:` does not grant permission to execute it.

**Fix required (TD-04b):** Add explicit allow entries in `.claude/settings.local.json` for subagent contexts. The required entries for `visual-reviewer` are listed in `structure/ai/mcp/smoke-test/tool-evidence.md §Subagent MCP Access`.

**Workaround (current):** Run validators in main session and pass results via prompt context. Main session captures browser evidence; subagent performs static analysis on passed-in results.

---

## Step 12 — Token Validators Confirmed

Run from `structure/design/tokens/validation/`:

```
token_resolver.py:    Exit 0 — 159 primitives, 91 semantic, 11 component tokens, 0 fatal errors
validate_contrast.py: Exit 0 — 67 PASS, 0 FAIL, 13 ADVISORY_FAIL, 7 IMPL_VERIFY
test_validation.py:   25/25 PASS
```

No changes to validators required by Step 29.

---

## Step 13 — Smoke-Test Documentation Created

| File | Purpose |
|------|---------|
| `structure/ai/mcp/smoke-test/README.md` | Fixture purpose, setup, server startup, reproduction steps |
| `structure/ai/mcp/smoke-test/results.md` | Tests A–I results, environment table, screenshot inventory |
| `structure/ai/mcp/smoke-test/tool-evidence.md` | 25 discovered tool identifiers, all executed tool calls, subagent blocking evidence, permission architecture table |
| `structure/ai/mcp/smoke-test/index.html` | Plain HTML smoke-test fixture |
| `structure/ai/mcp/smoke-test/screenshots/*.png` | 5 PNG files at 3 viewports + 3 themes |

---

## Step 14 — Technical Debt Updates

| ID | Change |
|----|--------|
| TD-04 | Marked RESOLVED (PARTIAL) for main session — browser launch verified, tools confirmed |
| TD-04b | New open item — subagent MCP + Bash permission isolation; target Step 30 or Phase 3 |

---

## Step 15 — Agent Matrix and Smoke-Tests Updated

- `structure/ai/agents/agent-matrix.md` — updated all 7 tool permission entries with confirmed `tools:` values; added subagent permission limitation notes
- `structure/ai/agents/smoke-tests.md` — discovery status table updated to "Discovered + Invoked"; Step 29 actual invocation evidence section added for all 7 agents

---

## Step 16 — Project Documentation Updated

| File | Change |
|------|--------|
| `structure/ai/mcp/playwright.md` | Added headless note; updated Firefox version to v1578 |
| `structure/ai/agents/README.md` | Added `tools:` frontmatter description; added Step 29 discovery note; added Subagent Permission Isolation section |
| `structure/ai/agents/smoke-tests.md` | Full Step 29 invocation evidence |
| `structure/ai/technical-debt.md` | TD-04 resolved partial; TD-04b added; open items table updated |
| `structure/ai/skills/README.md` | `react-component` and `visual-review` status updated to Active |
| `structure/ai/context-engineering.md` | Phase and Step 29 completion note added |
| `structure/ai/environment.md` | MCP config updated; subagents status to Active; Playwright verified |
| `structure/plan_ai_workflow.md` | Step 29 Done; Firefox version corrected; Phase 2 status updated |
| `structure/progress.md` | Task 2.7 Completed; Roadmap Phase 2 status updated; blocking items updated |
| `.claude/agents/visual-reviewer.md` | Mode B status updated: main session AVAILABLE; subagent context BLOCKED (TD-04b) |

---

## Deliverables Checklist

| Deliverable | Status |
|-------------|--------|
| `tools:` frontmatter in all 7 agent definitions | ✅ |
| `.mcp.json` pinned to @0.0.86 + --headless | ✅ |
| Firefox v1578 installed | ✅ |
| Smoke-test fixture (index.html) | ✅ |
| 5 screenshots captured | ✅ |
| 25 MCP tool identifiers documented | ✅ |
| All 7 subagents discovered + invoked | ✅ |
| TD-04 resolved (main session) | ✅ |
| TD-04b documented | ✅ |
| Smoke-test docs (README, results, tool-evidence) | ✅ |
| All project tracking files updated | ✅ |

---

## Open Items After Step 29

| ID | Description | Severity | Target |
|----|-------------|----------|--------|
| TD-04b | Subagent Playwright MCP + Bash permission isolation | Medium | Step 30 or Phase 3 |
| TD-02 | Component token reference validation in catalog specs | Low | Phase 3+ |
| TD-03 | 7 IMPL_VERIFY browser-dependent contrast pairs | Low | Phase 3–6 |
| TD-05 | Currency convention D8 unresolved | Medium | Phase 3 |

---

## Next Step

**Step 30 — Multi-Agent Workflow:** Assemble and test the full page-implementation orchestration chain.

Prerequisites: Step 30 explicit instruction from project owner.
