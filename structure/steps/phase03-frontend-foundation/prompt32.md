# Task 3.2 — Design Token Implementation

Act as the PCShop main Claude Code orchestrator. Implement the approved Design System tokens in the actual React frontend.

## 1. Read project context

Read:

- CLAUDE.md
- structure/progress.md
- structure/plan_frontend.md
- structure/design/design-system.md
- structure/design/design-baseline.md
- structure/design/responsive-design.md
- structure/design/tokens/README.md
- structure/design/tokens/primitives.md
- structure/design/tokens/semantic-tokens.md
- structure/design/tokens/component-tokens.md
- structure/design/tokens/premium.md
- structure/design/tokens/gaming.md
- structure/design/tokens/professional.md
- structure/design/tokens/tailwind-mapping.md
- structure/design/tokens/contrast-validation.md
- structure/ai/technical-debt.md
- structure/steps/phase03-frontend-foundation/result31.md

Inspect actual frontend source code, package.json, package-lock.json, Dockerfile and docker-compose.yaml.

Verify actual Step 31 status.

## 2. Activate Skills and delegate tasks

Use the implement-page orchestration skill and design-system skill through supported invocation mechanisms.

Use react-component expertise when appropriate.

Use visual-review for browser-stage token verification.

Record actual skill activation evidence.

Select:

- design-system-architect
- frontend-developer
- code-reviewer
- visual-reviewer
- qa-engineer

Consult frontend-architect only if an architectural issue requires it.

Use actual subagent delegation and structured handoffs.

Prefer foreground execution for Bash and MCP tasks.

Use orchestrator-mediated execution when direct tool access is blocked.

Do not simulate agents or fabricate invocation evidence.

## 3. Address Step 31 infrastructure findings

Independent inspection found:

- Local Node.js is reported as 24.15.0.
- frontend/Dockerfile uses node:20-alpine.
- jsdom 31.0.1 requires Node ^22.22.2 || ^24.15.0 || >=26.0.0 according to package-lock.json.
- @types/node is absent from package-lock.json.
- Playwright E2E tests were not executed.
- Eight npm audit advisories were reported without detailed evidence.
- CLAUDE.md still contains stale frontend directory descriptions.

Verify these findings.

### Node.js compatibility

Align the frontend Docker runtime with the approved local Node.js environment.

Preferred candidate: node:24.15.0-alpine.

Verify image availability and actual dependency compatibility.

Do not modify the backend Node.js runtime.

Add appropriate frontend Node.js engine requirements.

Verify the complete frontend dependency tree, not only direct dependencies.

### TypeScript configuration

Add compatible @types/node as a development dependency.

Ensure application, Node configuration and E2E TypeScript files are checked.

Correct the existing project-reference configuration if needed.

Update the typecheck script to cover all applicable TypeScript configurations.

Do not weaken strict mode or hide errors through unnecessary compiler exclusions.

### Dependency security

Execute:

- npm audit --json
- npm audit --omit=dev --json

Record actual advisories, affected packages, dependency paths, severity and available fixes.

Apply verified compatible non-breaking fixes where appropriate.

Do not execute npm audit fix --force.

Do not upgrade React, React Router or other approved major versions without authorization.

Report unresolved critical and high-severity vulnerabilities separately.

Do not claim a dependency upgrade is required without actual audit evidence.

### Playwright Test

Investigate the actual E2E blocker.

The current Playwright configuration contains a webServer that starts the development server automatically.

Therefore, a missing manually running dev server should not be treated as the sole blocker.

Verify Firefox browser availability for the installed @playwright/test version.

Install the required Firefox test browser if necessary.

Do not assume the existing MCP Firefox executable is compatible with Playwright Test.

Run the three existing E2E smoke tests.

Record actual errors if execution remains blocked.

### Docker and local files

Verify npm ci compatibility with the selected frontend runtime.

Attempt a frontend Docker image build if Docker is available.

Update .dockerignore to exclude local secrets and unnecessary generated test artifacts.

Do not modify unrelated backend or database configuration.

Update stale CLAUDE.md and environment documentation.

Keep infrastructure corrections limited to demonstrated issues.

## 4. Delegate token implementation planning

Ask design-system-architect to prepare:

- Primitive token inventory.
- Required semantic token inventory.
- Active component token inventory.
- Theme-specific overrides.
- Responsive overrides.
- Required Tailwind utility mappings.
- Font requirements.
- Known specification conflicts.
- Implementation order.
- Validation strategy.

Use actual canonical token definitions.

Expected historical inventory:

- 159 primitive tokens.
- 91 required semantic tokens.
- 92 Gaming semantic declarations including its additional gradient token.
- 11 active component tokens.

Verify actual counts rather than forcing them to match historical values.

Report unresolved TD-08 and TD-09 conflicts.

Do not silently resolve conflicting approved visual values.

## 5. Implement CSS token architecture

Create a maintainable token structure under frontend/src/themes/.

Suggested structure:

- primitives.css
- semantic.css, if shared defaults are needed
- component-tokens.css
- premium.css
- gaming.css
- professional.css

Use the actual design-system architecture where it differs from this suggestion.

Requirements:

- Shared primitives declared once.
- Semantic tokens mapped to approved primitives or approved values.
- Explicit effective values for all three themes.
- Professional default theme.
- Proper data-theme selectors.
- Approved component token overrides.
- Responsive overrides where specified.
- No undefined CSS custom property references.
- No circular references.
- No accidental theme-specific global overrides.

Keep approved Markdown specifications authoritative.

CSS files are the implementation of those specifications.

Do not introduce an additional manually maintained independent token registry.

Do not copy generated Stitch HTML.

## 6. Implement theme-specific tokens

Implement all approved effective tokens for:

### Premium

Preserve approved typography, warm neutral surfaces, monochrome actions, spacing, borders, radii, shadows and motion.

Use the corrected readable muted text token.

### Gaming

Preserve approved dark surfaces, purple action colors, cyan accent, typography and controlled decorative effects.

Implement the approved primary action gradient using existing semantic gradient tokens.

Do not substitute a single solid color for the approved gradient in its intended usage.

### Professional

Preserve approved light neutral surfaces, blue actions, typography, compact spacing and accessible interactive boundaries.

Use actual corrected semantic values.

Do not introduce new visual values without approval.

## 7. Implement component tokens

Implement all active component token defaults and approved overrides.

Include existing theme-specific values for:

- Header height.
- Hero minimum height.
- Filter panel width.

Implement responsive overrides according to the canonical specifications.

Do not activate rejected component token proposals.

Document unresolved component-token conflicts.

Where approved values conflict, report the affected token and authoritative sources. Do not invent a final resolution.

## 8. Implement TailwindCSS mappings

Update frontend/tailwind.config.ts using TailwindCSS 3.4.x conventions.

Map semantic and component tokens for applicable categories:

- Colors.
- Typography.
- Font sizes.
- Font weights.
- Line heights.
- Letter spacing.
- Spacing.
- Layout.
- Border widths.
- Border radii.
- Shadows.
- Transition durations.
- Transition timing.
- Focus indicators.
- Component dimensions.

Preserve approved responsive breakpoints.

Ensure that generated utility classes resolve the expected CSS properties.

Do not use arbitrary hardcoded design colors in application components.

Do not mix TailwindCSS v3 and v4 syntax.

Handle gradient backgrounds through appropriate CSS or Tailwind mappings.

Document limitations of color opacity modifiers when using CSS variables containing complete color values.

## 9. Implement global styles

Update frontend/src/index.css.

Import token files in a deterministic order.

Configure the appropriate global:

- Background.
- Text color.
- Font family.
- Typography.
- Box sizing.
- Focus behavior.
- Reduced motion support.

Avoid global styles that unexpectedly override component-level behavior.

Ensure Professional defaults work when data-theme is missing.

Preserve the existing initial theme bootstrap mechanism.

Full Zustand persistence and safe storage synchronization remain Step 33 responsibilities.

## 10. Prepare approved font integration

Inspect the approved typography specifications.

Expected fonts:

- Playfair Display.
- DM Sans.
- Rajdhani.
- Inter.

Verify actual licensing and reliable official font sources before introducing font files.

Prefer self-hosted fonts if consistent with project requirements.

Do not copy font binaries or remote font URLs from generated Stitch exports.

Include appropriate license notices when adding font assets.

Avoid adding unsupported font weights.

Do not introduce new fonts.

Distinguish configured font-family values from fonts actually loaded by the browser.

If full font loading must be deferred, document the limitation and required Step 33 work.

## 11. Create a temporary token preview

Extend the existing foundation smoke-test screen or create a small isolated development-only token preview.

It must demonstrate:

- Page background.
- Card background.
- Primary and secondary text.
- Muted text.
- Primary action.
- Secondary action.
- Interactive border.
- Focus indicator.
- Typography scale.
- Spacing.
- Component radii.
- Shadows.

Preserve the existing foundation heading so current smoke tests remain meaningful.

Use approved tokens exclusively.

Do not implement production Button, ProductCard, Header or other catalog components.

Do not implement the full Component Showcase planned for Step 35.

If temporary controls are introduced for verification, keep them clearly separate from production component contracts.

## 12. Add implementation-level token validation

Extend the existing deterministic validation approach to compare actual CSS declarations with the authoritative token specifications.

Reuse the existing Python resolver where practical.

Verify:

- Required token names.
- Effective values for all three themes.
- Primitive references.
- Missing CSS declarations.
- Undefined references.
- Circular references.
- Component defaults and overrides.
- Applicable responsive values.

Use standard-library tooling where practical.

Do not redesign the entire existing validation framework.

Distinguish documentation validation from actual frontend CSS implementation validation.

Add a regression test demonstrating that changing an implemented token to an incorrect value is detected.

Use temporary fixtures for negative tests.

Do not mutate approved production values to demonstrate failure.

## 13. Add browser-level token tests

Create appropriate Playwright Test scenarios.

For each theme:

- Open the running foundation application.
- Set the root data-theme attribute through the test environment.
- Verify representative computed CSS custom property values.
- Verify actual computed background and foreground styles.
- Verify representative Tailwind utility mappings.
- Verify applicable component token overrides.
- Verify that changing the theme updates rendered styles without reloading the page.

Use normalized browser color representations where necessary.

Do not test future Zustand behavior that is not implemented.

Include representative desktop and mobile responsive token checks.

Avoid claiming complete browser coverage from a few representative assertions.

## 14. Execute Playwright MCP visual review

Use the visual-reviewer agent.

Inspect the actual running frontend in:

- premium
- gaming
- professional

Use actual Playwright MCP browser calls.

Capture six screenshots:

- premium-1440.png
- gaming-1440.png
- professional-1440.png
- premium-390.png
- gaming-390.png
- professional-390.png

Use viewport dimensions:

- 1440 × 900
- 390 × 844

Save screenshots under:

structure/steps/phase03-frontend-foundation/artifacts/step32/

Verify actual screenshot dimensions.

Inspect typography, color rendering, representative token usage and responsive behavior.

Record actual browser console results.

Do not classify these screenshots as production page visual regression baselines.

Do not claim full WCAG compliance.

Preserve remaining browser-dependent checks that require production components.

## 15. Run validation

Execute actual available commands:

- npm ci or equivalent reproducible installation
- npm run typecheck
- npm run lint
- npm test
- npm run build
- npm run test:e2e

Run the existing design validators:

- python3 token_resolver.py
- python3 validate_contrast.py
- python3 test_validation.py -q

Run new CSS implementation validation.

Attempt the frontend Docker image build and report actual results.

Record command outputs and exit codes.

Do not fabricate successful results.

## 16. Code review and correction loop

Delegate actual source review to code-reviewer.

Review:

- Token architecture.
- Source-of-truth alignment.
- Theme selector correctness.
- Tailwind mappings.
- TypeScript configuration.
- Dependency compatibility.
- Docker runtime compatibility.
- Security findings.
- Test quality.
- Scope compliance.

Use the bounded correction loop with a maximum of two iterations.

Delegate authorized corrections to frontend-developer.

Repeat affected checks.

Stop and report unresolved mandatory failures.

## 17. QA validation

Delegate verification to qa-engineer.

Verify:

- Required token inventory.
- All three effective theme configurations.
- CSS implementation consistency.
- Representative browser computed styles.
- Responsive overrides.
- Build and test execution.
- Screenshot evidence.
- Remaining security advisories.
- Remaining technical debt.

Distinguish verified, partially verified, blocked and not tested items.

## 18. Update documentation

Update:

- CLAUDE.md
- structure/progress.md
- structure/plan_frontend.md
- structure/plan_frontend_testing.md
- structure/ai/environment.md
- structure/ai/technical-debt.md
- structure/design/tokens/README.md
- structure/design/tokens/tailwind-mapping.md

Record actual frontend implementation paths.

Update TailwindCSS version status to confirmed 3.4.x.

Record actual implement-page activation status from Step 31 and Step 32.

Preserve unresolved D8 currency convention and CatalogPage-specific decisions.

Do not rewrite historical execution records.

## 19. Save execution report

Create:

structure/steps/phase03-frontend-foundation/result32.md

Include:

1. Task objective.
2. Step 31 findings and corrections.
3. Actual Skill activation and agent delegation.
4. Node.js and Docker compatibility.
5. Actual npm audit results.
6. Token implementation architecture.
7. Exact implemented token inventory.
8. Theme-specific values and overrides.
9. Tailwind mappings.
10. Font integration status.
11. CSS validation implementation.
12. Browser computed-style tests.
13. Actual validation commands and results.
14. Playwright MCP screenshots.
15. Code review findings and corrections.
16. QA results.
17. Created and modified files.
18. Remaining blockers and technical debt.
19. Readiness for Step 33.
20. Actual task completion status.

## 20. Constraints

- Implement Design System tokens and targeted Step 31 corrections only.
- Preserve React 18 and TailwindCSS 3.4.x.
- Do not implement production UI components.
- Do not implement production pages.
- Do not implement Zustand themeStore or ThemeSwitcher yet.
- Do not implement cart functionality.
- Do not implement the complete API service layer.
- Do not modify backend source code or API contracts.
- Do not change approved design values without authorization.
- Do not overwrite original Stitch artifacts.
- Do not fabricate test, agent or browser execution.
- Do not commit or push without explicit authorization.
- Write source code and documentation in English.

Stop after Step 32.

Do not proceed automatically to Step 33 — Theme Management.