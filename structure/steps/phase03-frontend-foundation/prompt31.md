# Task 3.1 — Frontend Initialization

Act as the PCShop main Claude Code orchestrator.

This task begins actual frontend implementation using the AI Development Environment created during Phase 2.

## 1. Verify authorization and prerequisites

Read:

- CLAUDE.md
- structure/project.md
- structure/plan.md
- structure/plan_frontend.md
- structure/plan_frontend_testing.md
- structure/progress.md
- structure/ai/phase02-summary.md
- structure/ai/technical-debt.md
- structure/steps/phase02-ai_development_environment/prompt30_human_approval.md

Verify that the project owner has approved Phase 2 closure and authorized Phase 3.

Stop and report if authorization is missing.

Inspect the actual repository, including:

- frontend/
- backend/package.json
- shared/
- docker-compose.yaml
- Makefile
- .gitignore
- Existing Dockerfiles.
- Existing Node.js configuration.
- Existing package manifests and lockfiles.

Do not overwrite existing useful files.

## 2. Activate the orchestration skill

Invoke the project-local implement-page skill using the actual supported Claude Code mechanism.

Record actual activation evidence.

Classify this task as frontend-foundation infrastructure work.

The existing workflow routing does not explicitly define this task type. Use a minimal appropriate agent route:

- frontend-architect
- frontend-developer
- code-reviewer
- qa-engineer

Do not involve UI Designer or Visual Reviewer unless a specific requirement justifies their participation.

Use foreground execution for agents requiring Bash or MCP.

Use actual Agent tool delegation.

Do not simulate subagents in the main session.

If explicit skill invocation fails, document the actual error and follow the existing orchestrator-mediated fallback.

Do not falsely claim successful activation.

## 3. Inspect environment compatibility

Determine the actual:

- Node.js version.
- npm version.
- Operating system.
- Existing frontend directory contents.
- Package manager conventions.
- Backend Node.js compatibility requirements.
- Docker Node.js image version.

Select compatible dependency versions using actual package metadata and official documentation.

Preserve the approved React 18 architecture.

Do not blindly use the latest Vite template if it installs React 19 or incompatible dependencies.

Do not upgrade the existing backend runtime without authorization.

## 4. Delegate frontend foundation planning

Delegate a planning task to frontend-architect.

Request:

- Compatible dependency selection.
- Vite configuration strategy.
- TypeScript configuration.
- Frontend directory structure.
- ESLint configuration.
- Unit testing configuration.
- Playwright Test configuration.
- Existing Docker integration requirements.
- Development server configuration.
- Implementation order.
- Validation commands.

The architect must distinguish implemented infrastructure from future planned features.

Use the established structured handoff contract.

Review the plan before authorizing implementation.

## 5. Initialize frontend project

Delegate implementation to frontend-developer.

Initialize the frontend project in the existing frontend/ directory.

Approved dependencies:

### Runtime

- React 18.x
- React DOM 18.x
- React Router 6.x
- Zustand
- TanStack Query
- Axios

### Development

- Compatible Vite version.
- Compatible Vite React plugin.
- TypeScript.
- React 18-compatible TypeScript declarations.
- TailwindCSS 3.4.x.
- PostCSS.
- Autoprefixer.
- ESLint and required compatible configuration.
- Vitest.
- React Testing Library.
- Testing Library user-event.
- Testing Library jest-dom.
- jsdom.
- Playwright Test.

Verify actual peer dependency compatibility.

Use compatible stable versions.

Record exact selected versions.

Generate and preserve package-lock.json.

Do not use --force or --legacy-peer-deps to hide dependency conflicts.

Do not install unrelated dependencies.

Do not install React 19.

## 6. Configure project scripts

Configure appropriate scripts for:

- dev
- build
- preview
- typecheck
- lint
- test
- test:watch
- test:e2e

Use the actual supported commands of the selected dependencies.

Ensure non-interactive test execution is available.

Do not add scripts that pretend to validate functionality that is not implemented.

## 7. Configure TypeScript

Enable strict TypeScript mode.

Configure appropriate:

- JSX support.
- Module resolution.
- Browser libraries.
- React types.
- Vite environment types.
- Test environment types.
- Path aliases, if justified by the approved architecture.

Avoid unnecessary TypeScript configuration complexity.

Do not weaken strict type checking to resolve build errors.

## 8. Configure Vite

Create the required Vite configuration.

Inspect existing Docker and Makefile conventions before selecting development server settings.

Ensure:

- Local development works.
- Existing port conventions are preserved.
- The development server is not unnecessarily exposed.
- Future Docker integration remains possible.
- Production build output is generated correctly.

Do not implement the full API proxy architecture yet.

Do not modify backend API contracts.

## 9. Configure TailwindCSS foundation

Configure TailwindCSS 3.4.x and the required PostCSS integration.

Include the appropriate frontend source content paths.

Create only the minimal global stylesheet needed for the application to start.

Do not implement all three theme token sets during this task.

Complete Design Token Implementation is reserved for Step 32.

Do not introduce arbitrary visual design decisions.

## 10. Create initial source structure

Create the minimum useful project structure based on the approved frontend architecture:

frontend/
src/
components/
ui/
pages/
hooks/
services/
store/
themes/
types/
App.tsx
main.tsx

Use existing project conventions where they differ from this example.

Do not create empty placeholder files merely to populate directories.

Create the smallest runnable App component with an accessible heading:

PCShop — Frontend Foundation

Use a minimal neutral presentation.

This is a temporary infrastructure smoke-test screen.

It is not the production HomePage and does not replace any approved design.

Remove generated Vite demonstration logos, counters and sample styles.

Do not implement ProductCard, Button, Header, Footer or production pages yet.

## 11. Configure unit testing

Configure Vitest and React Testing Library.

Create an initial infrastructure smoke test that:

- Renders the App component.
- Verifies the accessible PCShop heading.
- Demonstrates that the React test environment is operational.

This test verifies infrastructure only.

Do not claim coverage of production business functionality.

## 12. Configure Playwright Test

Configure Playwright Test separately from the existing Playwright MCP server.

Prefer Firefox for initial consistency with the existing MCP environment.

Verify the actual installed browser executable and its compatibility with the selected Playwright Test version.

Do not assume the MCP browser installation is compatible with every Playwright Test package version.

Install only required test browser binaries if necessary and authorized.

Create a minimal browser smoke test that:

- Opens the frontend development server.
- Verifies the expected page heading.
- Confirms the initial screen loads successfully.

Use an available local port consistent with project conventions.

Do not use public test websites.

Do not expose temporary servers publicly.

Do not implement production E2E scenarios yet.

## 13. Verify existing Docker integration requirements

Inspect:

- frontend Docker configuration, if present.
- docker-compose.yaml.
- Makefile.
- Existing environment variable conventions.

Identify any incompatibility caused by the frontend initialization.

Make only minimal necessary frontend-specific corrections if required to preserve existing startup behavior.

Do not modify database, backend or observability configuration unnecessarily.

Full Docker integration validation is reserved for Foundation Validation.

## 14. Correct stale project documentation

Update current documentation to reflect actual approved decisions.

Correct:

- Roadmap Phase 1 completion status.
- Roadmap Phase 2 approval status.
- Roadmap Phase 3 start status.
- Four custom skills plus one external skill.
- CSS-first theme architecture rather than absolute CSS-only rules.
- React 18 and TailwindCSS 3.4.x approved versions.
- Single-value filter semantics.
- Behavior-oriented testing rather than mandatory snapshots for every component.
- The difference between configured skills and verified invocations.

Do not rewrite historical execution reports.

Do not silently resolve unapproved CatalogPage-specific visual conflicts.

Preserve TD-05 through TD-09 where decisions remain pending.

## 15. Execute initial validation

Run the actual commands supported by the created configuration.

Required checks:

- npm install completed successfully.
- npm dependency tree contains no unresolved relevant peer dependency conflicts.
- TypeScript typecheck passes.
- ESLint passes.
- Vitest infrastructure smoke test passes.
- Vite production build passes.
- Development server starts successfully.
- Playwright infrastructure smoke test passes, if browser prerequisites are satisfied.

Also run existing deterministic design validation:

- token_resolver.py
- validate_contrast.py
- test_validation.py

Record actual commands, exit codes and output summaries.

Do not claim successful tests without executing them.

## 16. Delegate code review

Delegate a read-only review to code-reviewer.

Review the actual source and configuration changes.

Verify:

- React 18 compatibility.
- Dependency consistency.
- TypeScript strictness.
- Build configuration.
- Testing configuration.
- Scope compliance.
- No unsupported application features.
- No accidental backend changes.
- No secrets in committed configuration.
- Maintainable project structure.

Require evidence-based findings.

Use the existing bounded correction loop, maximum two iterations.

Delegate authorized corrections to frontend-developer and repeat the affected validation.

## 17. Delegate QA validation

Delegate infrastructure verification to qa-engineer.

Request actual verification of:

- Application startup.
- Build.
- Unit testing infrastructure.
- Browser testing infrastructure.
- Accessible smoke-test heading.
- Reproducibility of npm installation from the lockfile.
- Known limitations.

If a tool is blocked, use authorized orchestrator-mediated execution.

Clearly distinguish:

- Actual automated tests.
- Manual inspection.
- Planned tests.
- Blocked checks.

Do not claim production accessibility or responsive compliance.

## 18. Perform Playwright MCP verification

Open the actual running frontend using Playwright MCP.

Verify:

- Browser navigation succeeds.
- Expected heading is visible.
- No relevant startup console errors occur.

Capture a screenshot of the initial frontend screen.

Save it under:

structure/steps/phase03-frontend-foundation/artifacts/step31/

Record the actual screenshot dimensions and MCP execution route.

This screenshot is infrastructure evidence, not an approved visual regression baseline.

Stop temporary processes created specifically for this task after validation.

Do not stop unrelated services.

## 19. Update execution records

Create the phase directory:

structure/steps/phase03-frontend-foundation/

Update:

- structure/steps/README.md
- structure/progress.md
- structure/plan.md
- structure/plan_frontend.md
- structure/ai/environment.md
- CLAUDE.md

Record actual implementation status.

Do not continue describing frontend/ as empty after successful initialization.

Update the actual available validation commands.

Record Step 31 completion and Step 32 pending.

## 20. Save execution report

Create:

structure/steps/phase03-frontend-foundation/result31.md

Include:

1. Task objective.
2. Verified Phase 2 approval.
3. Actual orchestration skill activation status.
4. Selected agents and delegation evidence.
5. Initial repository inspection.
6. Node.js and npm versions.
7. Exact installed dependency versions.
8. Dependency selection rationale.
9. Created frontend structure.
10. Configuration decisions.
11. Created and modified files.
12. Actual validation commands and exit codes.
13. Unit test results.
14. Playwright Test results.
15. Playwright MCP screenshot evidence.
16. Code review findings.
17. Correction loop results.
18. QA validation results.
19. Docker integration observations.
20. Remaining blockers and technical debt.
21. Readiness for Step 32.
22. Task completion status.

## 21. Constraints

- Actual frontend infrastructure implementation is authorized.
- Preserve React 18 and TailwindCSS 3.4.x.
- Do not implement production UI components.
- Do not implement complete pages.
- Do not implement theme switching yet.
- Do not implement production token sets yet.
- Do not implement the cart store or API service layer yet.
- Do not modify backend business logic or API contracts.
- Do not modify approved Stitch artifacts.
- Do not introduce new business functionality.
- Do not install unrelated dependencies.
- Do not broaden agent permissions unnecessarily.
- Do not fabricate skill activation, agent delegation, test results or screenshots.
- Do not commit or push changes without explicit project owner instruction.
- Write source code, configuration comments and documentation in English.

Stop after completing Step 31.

Do not proceed to Step 32 — Design Token Implementation automatically.