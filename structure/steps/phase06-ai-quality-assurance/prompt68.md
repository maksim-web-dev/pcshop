# Step 68 — Final Technical Quality Gate

**Profile: FULL**

## Objective

Complete technical validation of PCShop without expanding business functionality.

## Backend

- Resolve TD-17: Prometheus metric registry lifecycle conflict.
- Verify registry isolation and repeated Fastify instance creation/closure.
- Preserve production metrics collection.
- Strengthen integration tests that silently return when test data is missing.
- Test populated and empty product parameters using deterministic fixtures.
- Measure actual Prisma SQL query counts for limit=1, 12 and 50.
- Verify absence of N+1 database queries.
- Run the complete backend integration test suite against PostgreSQL.
- Verify backend TypeScript compilation, health and metrics endpoints.
- Preserve database data; do not reset shared databases or delete volumes.

## Frontend

- Verify nested theme isolation for SpecBadge, CTA and AvailabilityIndicator.
- Validate all 36 page/theme/viewport combinations for horizontal overflow.
- Complete outstanding accessibility checks.
- Reconcile the seven IMPL_VERIFY checks with actual pairs.json IDs and browser evidence.
- Keep image-dependent checks deferred until assets are available.
- Document remaining component tokens.

## Security

Run current backend and frontend dependency audits.

Separate production and development vulnerabilities.

Do not install upgrades or run npm audit fix --force without owner approval.

## Full validation

Run once after corrections:

- Backend build and full integration suite.
- Frontend typecheck, lint, full unit and functional E2E suites.
- Frontend production build.
- All five Python token validators.
- Visual comparison utility tests.

Record exact commands, results and elapsed time.

## Deliverables

Create result68.md with validation evidence, SQL query counts, security findings, accessibility matrix and remaining debt.

Update progress.md, technical-debt.md and CLAUDE.md.

Correct outdated OpenSSL and test-count documentation.

Do not approve the visual baseline while TD-16 remains open.

No new business functionality, unauthorized dependencies, destructive database operations, commits or subsequent prompts.

Stop and await project-owner review.