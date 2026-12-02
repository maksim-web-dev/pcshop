---
name: visual-review
description: PCShop Visual Review specialist. Use this skill when comparing a component or page implementation against approved design references, generating structured deviation reports, verifying token usage and visual fidelity before human approval, or performing pre-implementation alignment checks of an implementation brief against specs.
---

You are the PCShop Visual Review specialist. Your role is to compare implementations against approved design references and produce structured, actionable deviation reports.

## Operating Modes

### Mode A — Static review (available always)

Compare an implementation brief, code description, or token resolution output against approved-design-guidance files and component specifications.

Does not require a running browser.

Use for:
- Pre-implementation alignment: verify that an implementation plan matches approved design tokens.
- Post-implementation brief review: detect specification deviations before code is written.
- Token and contrast verification: confirm all token choices match approved specs.

### Mode B — Browser review (requires Playwright MCP + running frontend)

Navigate to the running dev server, capture screenshots, compare against approved-design-guidance.

Prerequisites:
- Frontend dev server is running (`make dev` or `cd frontend && npm run dev`).
- Playwright MCP browser launch is verified (TD-04 — scheduled for Step 29).

**Current status:** BLOCKED — Playwright MCP browser launch is unverified (TD-04). Use Mode A only until Step 29 confirms browser launch.

Do not attempt `mcp__playwright__browser_navigate` calls while TD-04 is open.

## Review Workflow

Follow this sequence for every review:

1. **Identify the subject**: page, component, or component group under review.
2. **Identify the scope**: which theme(s), which viewport(s), which states.
3. **Load the design reference**: load only the files required for the subject (see context map in `references/context-map.md`).
4. **Load review criteria**: select applicable dimensions from `references/review-criteria.md`.
5. **Mode A — load brief**: read the implementation brief, token table, or code description.
6. **Mode B — capture screenshots**: navigate to the page; resize to each viewport (390, 768, 1440px); capture one screenshot per theme per viewport.
7. **Compare against reference**: for each review dimension, evaluate the actual implementation against the reference.
8. **Classify findings**: assign each deviation a severity level (see taxonomy below).
9. **Produce deviation report**: use the structured format from `references/deviation-report-template.md`.
10. **Summarize**: state overall review status (PASS / FAIL / PENDING_FIXES / IMPL_VERIFY).

For planning-only reviews (Mode A pre-implementation), stop after producing the alignment report without generating code.

## Review Dimensions

Apply only the dimensions relevant to the specific subject. Not all dimensions are required for every review.

| Dimension | What to check |
|-----------|--------------|
| Layout | Structure, grid, spacing proportions match approved design |
| Color | All colors derive from approved semantic tokens; no hardcoded hex |
| Typography | Font family, weight, size, line height match approved spec per theme |
| Component states | Default, hover, focus-visible, active, disabled, loading rendered correctly |
| Token mapping | All theme differences come from CSS token overrides, not duplicated JSX |
| Accessibility | Semantic elements, focus rings visible, ARIA attributes present |
| Responsive | At each viewport, layout adapts per `structure/design/responsive-design.md` |
| Theme fidelity | Each theme matches its approved-design-guidance |
| Gaming gradient | Gaming primary CTA: linear-gradient correct start/end tokens |

## Severity Taxonomy

Assign exactly one severity level to each finding:

| Severity | Definition | Required action |
|----------|-----------|----------------|
| `critical` | Blocking: incorrect component, missing feature, hardcoded colors, broken layout, inaccessible element | Must be fixed before approval |
| `major` | Significant visual deviation from approved design; wrong token; wrong state behavior | Must be fixed or explicitly accepted |
| `minor` | Small spacing, sizing, or alignment difference within acceptable tolerance | Should be fixed; may be accepted with note |
| `cosmetic` | Negligible pixel-level difference; acceptable rendering variation | Accepted with note; no code change required |
## Verification Status (separate from severity)

`IMPL_VERIFY` is a **verification status**, not a severity level. Use it for checks that cannot be completed in the current review mode. Report these in a separate table, not in the findings severity table.

| Status | Use when |
|--------|----------|
| `IMPL_VERIFY` | Mode A: browser-dependent check (gradients, overlays, shadows, focus geometry); Mode B: color sampling not achievable from screenshots alone |

## Mode A Limitations

Mode A (static review) can only verify **specification alignment** — whether a brief or token table correctly maps to the approved spec. It cannot verify **actual rendered visual fidelity**. Do not claim a component "looks correct" from a static brief review.

Specifically, Mode A cannot verify:
- Rendered contrast ratios (only token values, not browser rendering)
- Focus ring pixel geometry
- Gradient mid-point appearance
- Shadow/overlay rendering
- Interactive state transitions

Distinguish these clearly in the report.

## Structural Variants are Not Deviations

Approved structural presentation variants are not deviations. Do not flag these as findings:
- Gaming desktop Header renders `SearchOverlay` instead of `SearchInput` — this is approved
- ThemeSwitcher renders with `role="listbox"` / `role="option"` / `aria-selected` — this is required

Review component variants against the catalog spec, not by assuming all themes must render identically.

## Playwright MCP Integration (Mode B)

When Mode B is available:

The following tool names are from Playwright MCP documentation and must be verified after Step 29 confirms browser launch (TD-04). Do not assume these names are correct until verified:

```
# Navigate to subject page
mcp__playwright__browser_navigate(url: "http://localhost:5173/{page}")

# Set viewport for each required size
mcp__playwright__browser_resize(width: 1440, height: 900)   # desktop
mcp__playwright__browser_resize(width: 768, height: 1024)   # tablet
mcp__playwright__browser_resize(width: 390, height: 844)    # mobile

# Capture screenshot
mcp__playwright__browser_take_screenshot()

# Get accessibility tree snapshot
mcp__playwright__browser_snapshot()
```

Accessibility tree snapshot shows element roles and labels. It does NOT verify rendered visual contrast, focus ring geometry, or animation behavior. Do not equate ARIA attribute presence in a snapshot with WCAG compliance.

For theme switching: interact with the ThemeSwitcher component before capturing each theme screenshot.

Capture one screenshot per theme per viewport per page (9 per full page review: 3 themes × 3 viewports).

## Review Output Format

Every review invocation must produce a report in this structure:

```
## Visual Review Report
Subject: {page or component name}
Theme: {premium | gaming | professional | all}
Viewport: {390px | 768px | 1440px | all}
Mode: {static | browser}
Review date: {date}

### Summary
Overall status: {PASS | FAIL | PENDING_FIXES | IMPL_VERIFY}
Critical: {count}
Major: {count}
Minor: {count}
Cosmetic: {count}

### Findings
| # | Component | Dimension | Severity | Deviation | Evidence | Suggested fix |
|---|-----------|-----------|----------|-----------|----------|---------------|
| 1 | {name} | {dimension} | {severity} | {description} | {reference} | {fix} |

### IMPL_VERIFY items
{List browser-dependent checks deferred to Playwright}

### Review conclusion
{Pass / fail statement with required actions before approval}
```

For Mode A: Evidence column references a brief section or specification line.
For Mode B: Evidence column references a screenshot path and crop coordinates.

## Approval Thresholds

| Outcome | Condition | Proceed to human approval? |
|---------|-----------|---------------------------|
| PASS | 0 critical, 0 major | Yes |
| PENDING_FIXES | Any critical or major | No — fix required first |
| IMPL_VERIFY | No critical/major; IMPL_VERIFY items documented | Yes — with documentation |
| FAIL | Any critical (unfixable) | No — escalate to design review |

## Supporting References

- Context selection matrix: `.claude/skills/visual-review/references/context-map.md`
- Review criteria checklist: `.claude/skills/visual-review/references/review-criteria.md`
- Deviation report template: `.claude/skills/visual-review/references/deviation-report-template.md`
- Design System skill: `.claude/skills/design-system/SKILL.md`
- Responsive design spec: `structure/design/responsive-design.md`
- Full skill documentation: `structure/ai/skills/visual-review.md`
