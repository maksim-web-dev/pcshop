# Task 2.5 — Custom Visual Review Skill

Act as a senior AI engineering architect and Claude Code skill developer.

## 1. Verify prerequisites

Read:

- CLAUDE.md
- structure/progress.md
- structure/plan_ai_workflow.md
- structure/ai/environment.md
- structure/ai/technical-debt.md
- structure/ai/skills/README.md
- structure/ai/skills/react-component.md
- structure/steps/phase02-ai_development_environment/result26.md
- .claude/skills/react-component/SKILL.md

Inspect the actual repository and `.claude/` configuration.

Verify Phase 1 closure and the actual status of Steps 23–26.

## 2. Confirm react-component skill status

The react-component skill was created in Step 26.

A session reload is required for Claude Code to discover a newly created project skill.

Document whether `Skill: react-component` appears in the current session system-reminder.

Distinguish:
- Skill file exists.
- Skill is discovered (appears in system-reminder).
- Skill is explicitly invoked.

Do not fabricate activation evidence.

## 3. Create the Visual Review Skill

Create:

.claude/skills/visual-review/SKILL.md

Use the name:

visual-review

The description must identify when to use this skill:

- Comparing a live screenshot against an approved design reference.
- Generating a structured deviation report.
- Reviewing a component or page implementation visually.
- Verifying token usage and visual fidelity before human approval.
- Pre-implementation static review of an implementation brief against specs.

Keep SKILL.md concise and actionable.

Use progressive disclosure.

Do not duplicate the full design documentation or other skill instructions.

## 4. Define review operating modes

The skill must support two distinct operating modes:

### Mode A — Static review (available now)

Compare a proposed implementation brief or code review output against approved-design-guidance files
and component specifications.

Does not require a running browser.

Useful for:
- Verifying that an implementation plan correctly maps to approved design tokens.
- Detecting specification deviations before writing code.
- Pre-implementation alignment checks.

### Mode B — Browser review (Phase 3+, requires Playwright MCP)

Navigate to the running frontend dev server.
Capture full-page screenshots at specified viewports.
Compare screenshots against approved-design-guidance files.

Requires:
- Running frontend dev server.
- Verified Playwright MCP browser launch (TD-04).

Do not perform browser navigation if Playwright MCP browser launch is unverified.
Document the TD-04 dependency explicitly.

## 5. Define the review workflow

The skill must instruct Claude Code to follow this sequence:

1. Identify the subject: page, component, or component group under review.
2. Identify the scope: which theme(s), which viewport(s), which states.
3. Load the authoritative design reference for the subject (approved-design-guidance files, component spec).
4. Load the review criteria applicable to the subject.
5. For Mode B: navigate to the page, capture screenshots at required viewports (mobile 390px, tablet 768px, desktop 1440px).
6. For Mode A: load the implementation brief or code description.
7. For each review dimension, compare the actual (screenshot or brief) against the reference.
8. Classify each finding by severity.
9. Produce a structured deviation report.
10. Summarize overall review status.

For planning-only tasks (pre-implementation review), stop after producing the alignment report.

## 6. Define review dimensions

The review must cover the following dimensions for every subject:

- Layout: overall structure, grid, spacing proportions match the approved design.
- Color: all colors are from approved semantic tokens; no hardcoded hex values.
- Typography: font family, weight, size, line height match approved spec per theme.
- Component states: default, hover, focus-visible, active, disabled, loading rendered correctly.
- Tokens: all visual differences between themes come from CSS tokens, not duplicated JSX.
- Accessibility: semantic elements, focus rings visible, ARIA attributes present.
- Responsive: at each viewport, layout adapts per approved responsive-design.md rules.
- Theme fidelity: each theme matches its per-page approved-design-guidance.

Not every dimension is required for every subject — apply only relevant dimensions.

## 7. Define severity taxonomy

Each deviation must be assigned exactly one severity level:

| Severity | Definition | Required action |
|----------|-----------|----------------|
| critical | Blocking: incorrect component, missing feature, hardcoded colors, broken layout, inaccessible element | Must be fixed before approval |
| major | Significant visual deviation from approved design; wrong token; wrong state behavior | Must be fixed or explicitly accepted |
| minor | Small spacing, sizing, or alignment difference within acceptable tolerance | Should be fixed; can be accepted with note |
| cosmetic | Negligible pixel-level difference; acceptable rendering variation | Accepted with note; no code change required |

Deviations with no actionable fix (e.g., IMPL_VERIFY items) are classified as IMPL_VERIFY — not a deviation severity.

## 8. Define context-loading strategy

Load only files relevant to the specific review subject. See the context map reference for the full matrix.

Minimal defaults:

- Component review → component spec + approved-design-guidance (page × theme) + semantic-tokens.md + relevant theme token file
- Full page review → approved-design-guidance (page × theme × viewport) + page spec + design-system.md
- Token verification only → semantic-tokens.md + relevant theme token file
- Responsive review → responsive-design.md + component spec + approved-design-guidance

Never load all 9 approved-design-guidance files for a single-component review.

Authoritative design references:

| Subject | Load |
|---------|------|
| Per-page per-theme design | `structure/design/stitch/{page}/{theme}/approved-design-guidance.md` |
| Responsive layout rules | `structure/design/responsive-design.md` |
| Component specifications | `structure/design/components/{catalog-file}.md` |
| Token values | `structure/design/tokens/semantic-tokens.md` + theme file |
| Design system rules | `structure/design/design-system.md` |

## 9. Define Playwright MCP integration instructions

The skill must document how to use Playwright MCP tools when Mode B is active.

Include:

- Use `mcp__playwright__browser_navigate` to navigate to the target URL.
- Use `mcp__playwright__browser_resize` to set viewport dimensions: 390, 768, 1440px width.
- Use `mcp__playwright__browser_take_screenshot` to capture full-page screenshots.
- Use `mcp__playwright__browser_snapshot` to get accessibility tree snapshots.
- For theme switching: interact with the ThemeSwitcher component before capturing each theme screenshot.
- Capture one screenshot per theme per viewport per page (9 per page: 3 themes × 3 viewports).

Blocking conditions:

- If the frontend dev server is not running, document as BLOCKED.
- If Playwright MCP browser launch is unverified (TD-04), document as BLOCKED and use Mode A only.

Do not attempt browser navigation in this skill if Playwright is blocked.

## 10. Define review output format

Every review invocation must produce a structured report in this format:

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
| 1 | {name} | {dimension} | {severity} | {description} | {screenshot ref or brief section} | {fix} |
...

### IMPL_VERIFY items
{List browser-dependent checks that cannot be verified in this mode}

### Review conclusion
{Pass / fail statement with required actions}
```

Actual screenshot paths go in the Evidence column for Mode B reviews.
Brief section references go in the Evidence column for Mode A reviews.

## 11. Create supporting references

Create:

.claude/skills/visual-review/references/context-map.md

.claude/skills/visual-review/references/review-criteria.md

.claude/skills/visual-review/references/deviation-report-template.md

### context-map.md

Map review subject types to minimum required authoritative context.

Include the full list of approved-design-guidance file paths.

### review-criteria.md

Provide the complete checklist of review dimensions for each subject type:

- UI primitive review criteria.
- Application shell review criteria (Header, Footer).
- Domain component review criteria (ProductCard, FilterPanel).
- Full page review criteria.

Reference the approved component states from `structure/design/components/component-states.md`.

### deviation-report-template.md

Provide the structured deviation report template with field definitions and example entries.

Include filled examples for both critical and cosmetic severity levels.

## 12. Prepare smoke test (static mode)

Perform a static visual review of the Button component implementation brief produced in Step 26 / prompt26_checks.md.

The input is the Button brief (token values, variant table, accessibility requirements, contrast results).

The reference is:
- `structure/design/components/ui-primitives.md` §1 (Button specification)
- Approved token values resolved during the design-system skill smoke test

Cover:
- Token alignment: do the resolved token values match the Button spec?
- Variant coverage: are primary, secondary, ghost correctly specified?
- State coverage: are default, hover, active, focus-visible, disabled, loading covered?
- Accessibility alignment: does the brief comply with the Button accessibility spec?
- Gaming gradient: is the gradient start/end documented correctly?
- Contrast results: do reported ratios match acceptance criteria?
- Specification conflicts: are any conflicts found?

Produce the full structured deviation report using the defined output format.

This smoke test must not use Playwright (Mode A only).

Do not modify any files during the smoke test.

## 13. Verify skill activation

A session reload is required after creating `.claude/skills/visual-review/SKILL.md`.

Document:
- Whether `Skill: visual-review` appears in the current session system-reminder.
- If not, provide exact manual verification steps.

Do not mark activation confirmed without session-restart evidence.

## 14. Create skill documentation

Create:

structure/ai/skills/visual-review.md

structure/ai/skills/visual-review-smoke-test.md

Document:

- Purpose.
- Skill identifier.
- Configuration location.
- Two operating modes (static / browser) and their prerequisites.
- Activation mechanism and session-reload requirement.
- Context-loading strategy.
- Review workflow.
- Severity taxonomy.
- Output format.
- Playwright MCP integration and TD-04 dependency.
- Smoke test evidence.
- Known limitations.
- Skill cooperation (design-system, react-component, visual-review).

Update structure/ai/skills/README.md.

## 15. Update project documentation

Update:

- structure/ai/environment.md — add visual-review skill entry; update status to Step 27 complete.
- structure/plan_ai_workflow.md — Step 27 status: Done.
- structure/progress.md — Task 2.5 row.

Do not rewrite historical reports.

Preserve TD-03, TD-04, and TD-05 until their actual acceptance criteria are met.

## 16. Constraints

- Create only the Custom Visual Review Skill.
- Do not perform browser navigation or screenshots (Playwright MCP unverified — TD-04).
- Do not create subagents (Step 28).
- Do not initialize the frontend.
- Do not install application dependencies.
- Do not implement production React components.
- Do not modify approved design values.
- Do not overwrite original Stitch artifacts.
- Do not modify historical prompt or result files.
- Do not fabricate skill activation or validation evidence.
- Do not claim WCAG compliance without browser-stage evidence.
- Preserve historical execution records.
- Write documentation and skill instructions in English.

## 17. Save execution report

Write:

structure/steps/phase02-ai_development_environment/result27.md

Include:

1. Task objective.
2. Verified prerequisites.
3. Actual react-component skill activation status.
4. Visual Review Skill metadata and file structure.
5. Two operating modes and their prerequisites.
6. Review workflow.
7. Review dimensions and severity taxonomy.
8. Playwright MCP integration status and TD-04 dependency.
9. Review output format.
10. Smoke test input and output (static mode).
11. Actual skill activation evidence.
12. Skill cooperation (all four skills).
13. Created and modified files.
14. Remaining blockers and limitations.
15. Readiness for Step 28.
16. Task completion status.

Stop after completing Step 27.

Do not create subagents or proceed to the next task automatically.
