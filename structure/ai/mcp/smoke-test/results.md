# PCShop MCP Smoke-Test Results

**Date:** 2026-12-02
**Step:** 29 — Playwright MCP and Agent Runtime Validation
**Executor:** Main Claude Code session (claude-sonnet-4-6)

---

## Environment

| Item | Value |
|------|-------|
| OS | Linux (Ubuntu) |
| Display | DISPLAY=:0, WAYLAND_DISPLAY=wayland-0 (desktop session present) |
| Claude Code version | 2.1.145 |
| `@playwright/mcp` version | 0.0.86 |
| Playwright core bundled | 1.66.0-alpha-2026-11-18 |
| Browser | Firefox 159.0 (playwright firefox v1578) |
| Browser path | `~/.cache/ms-playwright/firefox-1578` |
| MCP server status | Connected (confirmed via `claude mcp list` at session start) |
| Headless mode | Step 29 session: not headless (session started before `--headless` was added). Step 30 session and later: headless (`--headless` now in .mcp.json). |
| Fixture URL | http://127.0.0.1:18765/ |
| HTTP server | python3 -m http.server 18765 --bind 127.0.0.1 |

---

## Browser Binary Installation Note

Firefox v1578 was not installed at session start. The session started with the original `@latest` config which had firefox-1572 cached. After pinning to `@0.0.86` and adding `--headless`, the MCP server restarted and required firefox-1578 (bundled playwright-core 1.66 expects this version). Installation:

```bash
node ~/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/cli.js install firefox
# → Firefox 159.0 (playwright firefox v1578) downloaded to ~/.cache/ms-playwright/firefox-1578
```

---

## Test Results

### Test A — Browser Launch and Navigation

| Item | Result |
|------|--------|
| Tool | `mcp__playwright__browser_navigate` |
| URL | http://127.0.0.1:18765/ |
| Page title | PCShop MCP Smoke Test |
| HTTP status | 200 OK |
| **Status** | **PASS** |

### Test B — Accessibility Snapshot

| Item | Result |
|------|--------|
| Tool | `mcp__playwright__browser_snapshot` |
| Heading found | "PCShop MCP Smoke Test" (level 1) |
| Theme buttons | Professional [pressed], Gaming, Premium |
| Counter | "0" (aria-live region) |
| Text input | Textbox "Verification input" with placeholder |
| Active theme label | "professional" |
| **Status** | **PASS** |

Accessibility snapshot confirms all required elements present and correctly structured.

### Test C — Button Interaction

| Item | Result |
|------|--------|
| Tool | `mcp__playwright__browser_click` |
| Selector | `button:has-text("Increment")` |
| Counter before click | 0 |
| Counter after click | 1 |
| **Status** | **PASS** |

Note: First click attempt on page from initial session showed counter=2 (possible double-trigger). After page reload and clean state, single click reliably produces counter=1.

### Test D — Text Input

| Item | Result |
|------|--------|
| Tool | `mcp__playwright__browser_type` |
| Input text | `PCShop MCP verification` |
| Displayed value | `PCShop MCP verification` |
| **Status** | **PASS** |

### Test E — Theme Switching

| Theme | Active label | data-theme | Counter preserved | Input preserved |
|-------|-------------|------------|-----------------|----------------|
| professional (initial) | "professional" | professional | 1 | PCShop MCP verification |
| gaming | "gaming" | gaming ✅ | 1 ✅ | PCShop MCP verification ✅ |
| premium | "premium" | premium ✅ | — | — |

**Status: PASS** — theme `data-theme` attribute changes correctly; counter and input state preserved across theme switches. This validates the fixture only, not the future Zustand implementation.

### Test F — Responsive Viewport

| Viewport | Tool call | Actual dimensions | Controls visible |
|----------|-----------|-------------------|-----------------|
| 390×844 | `browser_resize(390, 844)` | 390×844 ✅ | Yes — layout adapts |
| 768×1024 | `browser_resize(768, 1024)` | 768×1024 ✅ | Yes |
| 1440×900 | `browser_resize(1440, 900)` | 1440×900 ✅ | Yes |

**Status: PASS** — viewport resize confirmed via screenshot dimensions (see screenshot inventory below). Note: this verifies fixture responsiveness only, not the production PCShop application.

### Test G — Screenshot Capture

| File | Dimensions | Size |
|------|-----------|------|
| `professional-1440.png` | 1440×900 | 48 KB |
| `gaming-1440.png` | 1440×900 | 46 KB |
| `premium-1440.png` | 1440×900 | 41 KB |
| `professional-768.png` | 768×1024 | 41 KB |
| `professional-390.png` | 390×844 | 37 KB |

**Status: PASS** — 5/5 screenshot files created, correct dimensions, valid PNG RGBA format.

### Test H — Browser Console

| Item | Result |
|------|--------|
| Tool | `mcp__playwright__browser_console_messages` |
| Errors | 0 |
| Warnings | 0 |
| **Status** | **PASS** |

### Test I — Cleanup

| Item | Result |
|------|--------|
| Browser closed | Yes — `mcp__playwright__browser_close` executed |
| HTTP server | Running (not stopped per user instruction — may be stopped manually) |
| **Status** | **PASS (browser); DEFERRED (server)** |

---

## Summary

| Test | Status |
|------|--------|
| A — Browser launch and navigation | PASS |
| B — Accessibility snapshot | PASS |
| C — Button interaction | PASS |
| D — Text input | PASS |
| E — Theme switching | PASS |
| F — Responsive viewport | PASS |
| G — Screenshot capture | PASS |
| H — Browser console | PASS |
| I — Cleanup | PASS (browser) |

**TD-04 resolution:** Browser launch, navigation, snapshot, interaction, screenshot, viewport resize, and console access all confirmed from the main Claude Code session. TD-04 is resolved for main-session MCP use.

**Subagent MCP access:** BLOCKED — see `tool-evidence.md` §Subagent MCP Access.
