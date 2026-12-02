# PCShop MCP Smoke-Test Fixture

**Created:** 2026-12-02 (Step 29)

This directory contains the isolated infrastructure smoke-test fixture used to verify Playwright MCP browser tool access in Claude Code sessions.

---

## Purpose

This fixture is **infrastructure verification only**. It is not a PCShop production page, not a React component, and not connected to any application logic or design tokens.

Its sole purpose is to confirm that the Playwright MCP server can:
- Launch a browser
- Navigate to a URL
- Capture accessibility snapshots
- Take screenshots at multiple viewports
- Interact with DOM elements (click, type)
- Read browser console output

---

## Fixture

**File:** `index.html`

Plain HTML + CSS + JavaScript. No React, no external dependencies, no network requests.

**Controls:**
- Three theme buttons (professional / gaming / premium) — sets `data-theme` on `<html>`
- Counter with Increment button — initial value 0
- Text input with live value display
- Responsive layout (adapts at 480px breakpoint)
- Visible focus indicators on all interactive elements

**Default theme:** professional

---

## Running the Server

```bash
cd structure/ai/mcp/smoke-test
python3 -m http.server 18765 --bind 127.0.0.1
```

**Local URL:** http://127.0.0.1:18765/

Do not expose this fixture publicly. It is bound to 127.0.0.1 only.

---

## MCP Configuration

Playwright MCP server: configured in `.mcp.json` at the project root.

```json
{
  "mcpServers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@playwright/mcp@0.0.86", "--browser", "firefox", "--headless"]
    }
  }
}
```

**Note:** The `--headless` flag was added in Step 29 for reproducible automated testing. This change requires a Claude Code session restart to take effect for new MCP instances.

**Package:** `@playwright/mcp@0.0.86`
**Playwright core:** 1.66.0-alpha-2026-11-18
**Firefox:** 159.0 (playwright firefox v1578) at `~/.cache/ms-playwright/firefox-1578`

---

## Screenshots

Screenshots captured during Step 29 smoke tests are stored in `screenshots/`.

| File | Viewport | Theme |
|------|----------|-------|
| `professional-1440.png` | 1440×900 | Professional |
| `gaming-1440.png` | 1440×900 | Gaming |
| `premium-1440.png` | 1440×900 | Premium |
| `professional-768.png` | 768×1024 | Professional |
| `professional-390.png` | 390×844 | Professional |

---

## Reproduction

1. Start server: `python3 -m http.server 18765 --bind 127.0.0.1`
2. Open Claude Code from project root (Playwright MCP auto-connects)
3. Use `mcp__playwright__browser_navigate` to navigate to `http://127.0.0.1:18765/`
4. Run smoke tests via MCP tool calls (see `results.md` for the test sequence)
