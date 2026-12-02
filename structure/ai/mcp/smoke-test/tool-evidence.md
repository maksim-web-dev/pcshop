# PCShop MCP Smoke-Test — Tool Evidence

**Date:** 2026-12-02
**Step:** 29

---

## MCP Server Connection

| Item | Value |
|------|-------|
| Server identifier | `playwright` |
| Transport | stdio |
| Executable | `npx` |
| Package | `@playwright/mcp@0.0.86` |
| Browser | `--browser firefox` |
| Headless mode | `--headless` (added Step 29; takes effect on next session restart) |
| Connection status | **Connected** (confirmed via `claude mcp list` at session start) |
| OS | Linux, DISPLAY=:0, WAYLAND=wayland-0 |

---

## Discovered Tool Names

Actual tool identifiers confirmed from deferred tool registry (system-reminder) in this session:

| Tool identifier | Capability |
|----------------|-----------|
| `mcp__playwright__browser_navigate` | Navigate to URL |
| `mcp__playwright__browser_snapshot` | Accessibility tree snapshot |
| `mcp__playwright__browser_take_screenshot` | Screenshot capture |
| `mcp__playwright__browser_resize` | Viewport resize |
| `mcp__playwright__browser_click` | Element click |
| `mcp__playwright__browser_type` | Type text |
| `mcp__playwright__browser_fill_form` | Fill form fields |
| `mcp__playwright__browser_find` | Find elements |
| `mcp__playwright__browser_hover` | Hover over element |
| `mcp__playwright__browser_select_option` | Select dropdown option |
| `mcp__playwright__browser_press_key` | Press keyboard key |
| `mcp__playwright__browser_wait_for` | Wait for condition |
| `mcp__playwright__browser_evaluate` | Execute JavaScript |
| `mcp__playwright__browser_console_messages` | Retrieve console output |
| `mcp__playwright__browser_tabs` | List/manage tabs |
| `mcp__playwright__browser_close` | Close browser |
| `mcp__playwright__browser_navigate_back` | Navigate back |
| `mcp__playwright__browser_drag` | Drag element |
| `mcp__playwright__browser_drop` | Drop element |
| `mcp__playwright__browser_emulate_media` | Emulate media type |
| `mcp__playwright__browser_file_upload` | Upload file |
| `mcp__playwright__browser_handle_dialog` | Handle dialog |
| `mcp__playwright__browser_network_request` | Single network request |
| `mcp__playwright__browser_network_requests` | List network requests |
| `mcp__playwright__browser_run_code_unsafe` | Run unsafe code (excluded from visual-reviewer allowlist) |

---

## Executed Tool Calls (Main Session)

| Tool | Arguments | Result |
|------|----------|--------|
| `mcp__playwright__browser_navigate` | url: http://127.0.0.1:18765/ | PASS — page title: PCShop MCP Smoke Test |
| `mcp__playwright__browser_snapshot` | (none) | PASS — accessibility tree returned |
| `mcp__playwright__browser_click` | button:has-text("Increment") | PASS — counter 0→1 |
| `mcp__playwright__browser_type` | #test-input, "PCShop MCP verification" | PASS — text displayed |
| `mcp__playwright__browser_click` | button:has-text("Gaming") | PASS — theme changed |
| `mcp__playwright__browser_click` | button:has-text("Premium") | PASS — theme changed |
| `mcp__playwright__browser_click` | button:has-text("Professional") | PASS — theme changed |
| `mcp__playwright__browser_resize` | 390×844 | PASS |
| `mcp__playwright__browser_resize` | 768×1024 | PASS |
| `mcp__playwright__browser_resize` | 1440×900 | PASS |
| `mcp__playwright__browser_take_screenshot` | professional-390.png (fullPage) | PASS — 390×844 PNG |
| `mcp__playwright__browser_take_screenshot` | professional-768.png (fullPage) | PASS — 768×1024 PNG |
| `mcp__playwright__browser_take_screenshot` | professional-1440.png (fullPage) | PASS — 1440×900 PNG |
| `mcp__playwright__browser_take_screenshot` | gaming-1440.png (fullPage) | PASS — 1440×900 PNG |
| `mcp__playwright__browser_take_screenshot` | premium-1440.png (fullPage) | PASS — 1440×900 PNG |
| `mcp__playwright__browser_console_messages` | level: warning, all: true | PASS — 0 errors, 0 warnings |
| `mcp__playwright__browser_close` | (none) | PASS — browser closed |

---

## Subagent MCP Access

The `visual-reviewer` subagent was delegated a controlled browser task (Step 10 of prompt29). The agent attempted to use `mcp__playwright__browser_navigate` and was blocked by the Claude Code permission system before the browser could be launched.

| Step | Tool | Result |
|------|------|--------|
| 1 — Navigate | `mcp__playwright__browser_navigate` | **BLOCKED** — permission denied at harness level |
| 2 — Snapshot | `mcp__playwright__browser_snapshot` | NOT ATTEMPTED |
| 3 — Screenshot | `mcp__playwright__browser_take_screenshot` | NOT ATTEMPTED |

**Root cause:** The session's `.claude/settings.local.json` permission allowlist does not apply to subagent contexts. MCP browser tools require explicit allowlist entries that are inherited by subagents. Without these entries, the subagent's Playwright MCP tool calls are blocked by the permission gate even though the tool is listed in the agent's `tools:` frontmatter.

**Distinction:**
- `tools:` frontmatter restricts which tool categories the agent can be offered (enforced at the tool-offering layer)
- Claude Code permission system applies on top — specific tool calls are still subject to `allow`/`deny` rules
- Session-level permissions are NOT automatically inherited by subagents

**Fix applied:** Explicit MCP tool permissions present in `.claude/settings.local.json` (confirmed effective).

**Current status:** Visual Reviewer subagent MCP access — **RESOLVED** (Step 30 pre-task, 2026-12-02).

**TD-04b verification result:**

| Step | Tool | Result |
|------|------|--------|
| 1 — Navigate | `mcp__playwright__browser_navigate` | **AUTO-APPROVED** — page title: PCShop MCP Smoke Test |
| 2 — Snapshot | `mcp__playwright__browser_snapshot` | **AUTO-APPROVED** — accessibility tree returned |
| 3 — Screenshot | `mcp__playwright__browser_take_screenshot` | **AUTO-APPROVED** — `td04b-verification.png` written (44 KB, confirmed on disk) |
| 4 — Close | `mcp__playwright__browser_close` | **AUTO-APPROVED** |

**Root cause of Step 29 failure:** explicit `mcp__playwright__browser_*` allow entries were absent from `settings.local.json` at the time. After adding them, foreground subagents auto-approve all listed MCP tools.

**Foreground vs background distinction:** Foreground subagents inherit explicit allow entries. Background subagents (`run_in_background: true`) have not been re-tested; use foreground for all interactive workflows.

---

## Design System Architect Bash Access

The `design-system-architect` subagent was delegated a token resolution task requiring validator execution. The agent was able to read all required token files successfully, but Bash execution was blocked.

| Item | Result |
|------|--------|
| Read access | PASS — all token files read |
| Bash execution | **BLOCKED** — permission denied at harness level |

**Root cause:** Same mechanism as MCP tool blocking. Session-level Bash patterns (`Bash(python3 *)`) in `settings.local.json` are NOT automatically inherited by subagents. The `design-system-architect` agent has `Bash` in its `tools:` frontmatter (correctly listed), but the per-command permission gate still blocks execution without explicit approval.

**Fix applied:** Specific Bash command allow entries present in `.claude/settings.local.json`:
- `Bash(python3 token_resolver.py --report)`
- `Bash(python3 token_resolver.py)`
- `Bash(python3 validate_contrast.py)`
- `Bash(python3 test_validation.py -q)`

**TD-04b verification result (Step 30 pre-task):** All three validator commands auto-approved in foreground subagent context. Exit 0 for all three. No permission prompt shown.

**Note:** These are specific command allow rules, not wildcards. Arbitrary `python3` commands are not pre-approved.

---

## Permission Architecture — Verified vs Assumed

| Mechanism | Type | Verified |
|-----------|------|---------|
| `tools:` frontmatter restricts tool categories | Technically enforced | ✅ Confirmed — agent offered only listed tools |
| Session `settings.local.json` allow rules | Applies to main session only | ✅ Confirmed — subagents require separate grants |
| `bypassPermissions` not used | Instruction-level + config | ✅ Confirmed |
| Read-only agents cannot write files | Technically enforced (no Write/Edit in tools list) | ✅ Confirmed for ui-designer, frontend-architect, code-reviewer, visual-reviewer |
| Bash does not enforce directory restrictions | Instruction-level only | Documented (not tested destructively) |
| Write/Edit do not enforce directory restrictions | Instruction-level only | Documented (not tested destructively) |
| MCP tool calls require explicit session permission | Technically enforced | ✅ Confirmed — visual-reviewer blocked |
