# PCShop — Visual Review Skill

**Version:** 1.0 (2026-12-02)
**Phase:** 2 — AI Development Environment (Step 27)
**Status:** Created — session reload required to discover as `/visual-review`

---

## Purpose

The Visual Review Skill provides Claude Code with structured instructions for comparing component and page implementations against the PCShop approved design references. It produces actionable deviation reports with severity classifications, enabling a consistent review process before human approval.

---

## Skill Identifier

| Property | Value |
|---------|-------|
| Identifier | `visual-review` |
| Invocation | `/visual-review` or `Skill(skill: "visual-review")` |
| File location | `.claude/skills/visual-review/SKILL.md` |
| Scope | Project (this repository only) |
| Discovery | Session started from project root; or session reload after creation |

**Identifier note:** Custom project skills use a simple identifier (not namespaced). The correct identifier is `visual-review`, not `visual-review:visual-review`.

---

## When to Use This Skill

Activate when the task involves:
- Comparing a live browser screenshot against an approved design reference
- Generating a structured deviation report before human approval
- Reviewing a component or page implementation visually
- Verifying that resolved token values match the approved design specification
- Pre-implementation alignment check of an implementation brief against specs

Do not activate for token creation, React implementation, or backend tasks.

---

## Configuration Location

```
.claude/skills/visual-review/
├── SKILL.md                                      # Skill instructions (this skill's source)
└── references/
    ├── context-map.md                            # Review subject → minimum required context
    ├── review-criteria.md                        # Component/page review checklists
    └── deviation-report-template.md             # Structured output format + field definitions
```

---

## Two Operating Modes

### Mode A — Static Review (always available)

Compare an implementation brief, resolved token table, or code description against the approved-design-guidance files and component specifications. No browser or running frontend required.

**Use for:**
- Pre-implementation alignment checks
- Token usage verification
- Detecting specification deviations before writing code

### Mode B — Browser Review (Phase 3+, blocked by TD-04)

Navigate to the running frontend dev server via Playwright MCP. Capture screenshots at 390px, 768px, 1440px viewports. Compare screenshots against approved-design-guidance files.

**Current status:** BLOCKED — Playwright MCP browser launch is unverified (TD-04). Browser review is not available until Step 29 confirms launch.

**Prerequisites when unblocked:**
- Running frontend dev server (`make dev`)
- Verified Playwright MCP browser launch (TD-04 resolved in Step 29)

---

## Activation Mechanism

Custom project skills are discovered by Claude Code at session start if the session is started from the project root directory. After creating `.claude/skills/visual-review/SKILL.md`, a session reload is required.

**Verification levels:**
- Skill file exists: ✅ (created Step 27)
- Skill is discovered: Pending session reload
- Skill is explicitly invoked: Pending — cannot confirm without a fresh session
- Skill is automatically activated: Never — custom skills are explicitly invoked only
- Instructions were manually read: ✅ (this document is the design record)

**Manual verification steps (after session reload):**
1. Start a new Claude Code session from `/home/max/IdeaProjects/pcshop`
2. The session system-reminder should include `Skill: visual-review` with `Path: projectSettings:visual-review`
3. Invoke via `/visual-review` with a component or page review task

---

## Context-Loading Strategy

Load only files relevant to the specific review subject. See `.claude/skills/visual-review/references/context-map.md` for the full selection matrix.

**Defaults by review type:**

| Review | Minimum context |
|--------|----------------|
| Single UI component | Component spec + `semantic-tokens.md` + relevant theme file |
| Application shell component | `application-shell.md` + `semantic-tokens.md` + all 3 theme files + `responsive-design.md` |
| Full page (single theme) | `approved-design-guidance` (page × theme) + page spec + `design-system.md` + `semantic-tokens.md` + theme file |
| Full page (all themes) | 3 × `approved-design-guidance` + page spec + `design-system.md` + `semantic-tokens.md` + all 3 theme files |
| Token check only | `semantic-tokens.md` + affected theme file(s) |

---

## Review Workflow

1. Identify subject and scope (page/component, theme(s), viewport(s), states).
2. Load only the required authoritative context.
3. Load applicable review criteria from `references/review-criteria.md`.
4. For Mode A: load the implementation brief or token table.
5. For Mode B: navigate to the page; capture screenshots at each required viewport.
6. Compare against approved-design-guidance on each review dimension.
7. Classify each finding by severity (critical / major / minor / cosmetic / IMPL_VERIFY).
8. Produce a structured deviation report (see `references/deviation-report-template.md`).
9. State overall review status (PASS / FAIL / PENDING_FIXES / IMPL_VERIFY).

---

## Severity Taxonomy

| Severity | Definition | Required action |
|----------|-----------|----------------|
| `critical` | Blocking: incorrect component, missing feature, hardcoded colors, broken layout, inaccessible element | Must be fixed before approval |
| `major` | Significant visual deviation; wrong token; wrong state behavior | Must be fixed or explicitly accepted |
| `minor` | Small deviation within acceptable tolerance | Should be fixed; may be accepted with note |
| `cosmetic` | Negligible pixel-level difference; acceptable rendering variation | Accepted with note; no code change required |
| `IMPL_VERIFY` | Browser-dependent check; cannot be verified in static analysis | Deferred to Playwright verification |

---

## Approval Thresholds

| Status | Condition |
|--------|-----------|
| `PASS` | 0 critical, 0 major |
| `PENDING_FIXES` | ≥1 critical or ≥1 major |
| `IMPL_VERIFY` | 0 critical/major; IMPL_VERIFY items documented |
| `FAIL` | Critical finding with no actionable fix |

---

## Playwright MCP Integration

When Mode B is unblocked (Step 29+), the skill uses these MCP tools:

```
mcp__playwright__browser_navigate       # Navigate to target URL
mcp__playwright__browser_resize         # Set viewport dimensions
mcp__playwright__browser_take_screenshot # Capture full-page screenshot
mcp__playwright__browser_snapshot       # Get accessibility tree
```

Capture one screenshot per theme per viewport per page (9 screenshots for a full page review).

---

## Known Limitations

| Limitation | Status | Unblocked by |
|-----------|--------|-------------|
| Browser review (Mode B) | BLOCKED — TD-04 | Step 29 Playwright MCP verification |
| Running frontend required for Mode B | BLOCKED — frontend not initialized | Phase 3 frontend init |
| Gradient mid-point contrast | IMPL_VERIFY | Phase 3+ color sampling |
| Shadow boundary contrast (3:1) | IMPL_VERIFY | Phase 3+ browser rendering |
| Focus ring geometry WCAG 2.4.11 | IMPL_VERIFY | Phase 3+ axe-core |
| Hero/overlay text contrast | IMPL_VERIFY | Phase 3+ in-browser sampling |
| Automated screenshot diff | NOT IMPLEMENTED | Playwright visual regression (Phase 5) |

---

## Skill Cooperation

| Skill | Relationship |
|-------|------------|
| Design System (`design-system`) | Visual review consumes resolved token values and contrast check results from the design-system skill. Run `/design-system` first when reviewing token usage. |
| React Component (`react-component`) | The react-component skill produces implementation briefs that are the primary Mode A review input. Visual review validates those briefs before coding. |
| Visual Review (`visual-review`) | Validates implementation briefs (Mode A) and live screenshots (Mode B). Produces deviation reports that gate human approval. |
| Frontend Design (`frontend-design:frontend-design`) | Supplementary creative guidance only. Visual review never uses this skill as a source of truth — only approved-design-guidance files are authoritative. |

---

## Validation Commands

No new validation commands added in Step 27. Existing validators remain:

```
cd structure/design/tokens/validation
python3 token_resolver.py      # 0 fatal errors
python3 validate_contrast.py   # 67 PASS, 0 FAIL, 0 TOKEN_ERROR
python3 test_validation.py     # 25/25 PASS
```

---

## Execution Record

Created: Step 27 (2026-12-02)
Smoke tests: `structure/ai/skills/visual-review-smoke-test.md`
