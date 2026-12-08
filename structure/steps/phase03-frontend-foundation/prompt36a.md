# Task 3.6a — Foundation Final Corrections

Act as the PCShop main Claude Code orchestrator.

Perform targeted corrections identified during independent Step 36 review. Do not repeat the entire Foundation Validation task.

## 1. Fix Python test isolation

Independent execution against the submitted frontend and structure archives produced:

- token_resolver.py: exit 0
- validate_contrast.py: exit 0
- validate_css_tokens.py --strict: exit 0
- test_validation.py -q: 32/33 passed
- test_negative.py -q: 7/7 passed

Failing test:

test_07_same_token_in_different_selectors_not_duplicate

Unexpected errors:

- UNDEFINED_VAR_REF: --primitive-gaming-border (in index.css)
- UNDEFINED_VAR_REF: --primitive-gaming-deep (in index.css)

Investigate fixture isolation. Ensure temporary token fixtures do not scan unrelated production source files.

Do not disable production source validation.

## 2. Complete remaining CSS validator checks

Two additional independent CLI negative tests returned exit code 0:

- Change --primitive-gaming-border to #FFFFFF.
- Change the root default --header-height-desktop to 73px.

Both must fail.

Extend the existing validator to compare:

- Canonical primitive values.
- Component default values.
- Required theme overrides.
- Effective semantic values.
- Undefined and circular references across effective token scopes.

Reuse token_resolver.py.

Do not introduce another independent token registry.

Run CLI regression tests using complete temporary copies of the actual frontend theme files.

Verify that each incorrect value produces a non-zero exit code.

Resolve TD-11 only when these checks pass.

## 3. Repeat security audit correctly

The submitted Step 36 artifacts npm-audit-full.json and npm-audit-prod.json contain ENOLOCK errors instead of audit results.

Run both commands from frontend/, where package-lock.json exists:

- npm audit --json
- npm audit --omit=dev --json

Save valid JSON outputs and actual exit codes.

Inspect actual advisories, affected versions, vulnerable functionality, dependency paths and available fixes.

Provide a concise migration proposal if major upgrades are necessary.

Do not assume React Router 7 or Vitest 5 is required without verified evidence.

Do not perform unauthorized major upgrades.

## 4. Finish API input validation

Review normalizeProductFilters.ts, catalogUrl.ts and useProducts.ts.

The current productTypeId and categoryId normalization accepts arbitrary non-empty strings.

Define consistent behavior for invalid UUID filters.

Preserve meaningful invalid-request handling.

Add targeted regression tests.

Do not modify backend contracts.

## 5. Execute real backend integration

Assume the project owner has prepared the local .env file and started Docker services. Verify this prerequisite.

Perform the real backend and browser integration checks defined in Prompt 36, Sections 7 and 8.

Use actual seeded PostgreSQL data.

Verify all six GET endpoints, pagination, sorting, dynamic parameter filters, product details and error responses.

Open /dev/api using Playwright MCP.

Verify successful rendering of actual backend responses.

Verify theme switching preserves loaded data and does not independently trigger duplicate requests.

Do not use mocks as evidence of real backend integration.

Do not delete database volumes or expose credentials.

If the prerequisite remains unavailable, record the actual blocker.

## 6. Correct Phase 4 roadmap

Use the authoritative 43-component catalog and component-dependencies.md.

Do not introduce PriceDisplay, ProductImage, StockBadge or PaginationControls as additional production components without approval.

Proposed initial batches:

- Step 37: Spinner, Button, IconButton.
- Step 38: Input, Radio, Select.
- Step 39: Badge, Card, Skeleton.
- Step 40: Dialog, Drawer.

Preserve the existing ThemeSwitcher.

Keep later application-shell, domain and page-section components in dependency order.

## 7. Final validation

Run:

- npm run typecheck
- npm run lint
- npm test
- npm run build
- npm run test:e2e
- python3 token_resolver.py
- python3 validate_contrast.py
- python3 validate_css_tokens.py --strict
- python3 test_validation.py -q
- python3 test_negative.py -q

Run any newly created CLI regression tests.

Record actual results.

Use a focused code review and QA verification. Delegate only necessary tasks.

## 8. Update documentation

Update:

- CLAUDE.md
- structure/progress.md
- structure/ai/technical-debt.md
- structure/ai/phase03-summary.md
- prompt36_human_approval.md

Use npm run typecheck as the comprehensive typechecking command.

Correct the Step 36 screenshot inventory: the submitted directory contains 13 PNG files.

Do not rewrite historical result36.md.

Preserve unresolved design decisions and font self-hosting limitations.

## 9. Save execution report

Create:

structure/steps/phase03-frontend-foundation/result36a.md

Include actual corrections, executed tests, valid security audit evidence, backend integration status and remaining blockers.

Prepare the final Phase 3 closure recommendation.

Do not implement new production components.

Do not start Phase 4 automatically.

Do not commit or push without explicit authorization.