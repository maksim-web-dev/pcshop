# Task 2.7 — Playwright MCP and Agent Runtime Validation

Act as a senior AI engineering architect, Claude Code integration engineer and browser automation engineer.

## 1. Verify prerequisites

Read:

- CLAUDE.md
- structure/progress.md
- structure/plan_ai_workflow.md
- structure/ai/environment.md
- structure/ai/technical-debt.md
- structure/ai/mcp/playwright.md
- structure/ai/agents/README.md
- structure/ai/agents/agent-matrix.md
- structure/ai/agents/handoff-contract.md
- structure/ai/agents/smoke-tests.md
- structure/steps/phase02-ai_development_environment/result28.md

Inspect:

- Actual root .mcp.json.
- .claude/settings.json.
- All seven agent definitions.
- All three repository-local SKILL.md files.

Verify that Phase 1 is closed and Step 28 configuration creation is complete.

Distinguish configuration creation from actual runtime verification.

## 2. Correct Step 28 agent tool restrictions

Independent inspection of the submitted agent definitions found that all seven YAML frontmatter sections contain only name and description.

The tools restrictions described in result28.md are absent from the actual definitions.

Verify this finding against the current repository.

Consult official Claude Code documentation and inspect the installed version before modifying agent metadata.

Configure explicit least-privilege tool allowlists using supported frontmatter fields.

### UI Designer

Read-only inspection tools:

- Read
- Grep
- Glob

### Frontend Architect

Read-only inspection tools:

- Read
- Grep
- Glob

### Code Reviewer

Read-only inspection tools:

- Read
- Grep
- Glob

Do not grant Edit, Write or Bash to these three agents unless a demonstrated approved requirement exists.

### Design System Architect

Allow read-only inspection and execution of authorized deterministic validation commands.

If Bash is required, distinguish Bash tool availability from command-level permission restrictions.

Do not describe this agent as technically read-only when Bash can modify files.

### Frontend Developer

Allow tools needed for authorized implementation and validation.

Do not authorize application implementation during Step 29.

### Visual Reviewer

Allow read-only inspection and the required verified Playwright MCP browser tools.

Do not grant production source editing tools.

Verify actual MCP tool identifiers before including them.

### QA Engineer

Allow tools required for authorized test preparation and execution.

During Step 29, restrict the task to planning and smoke-test validation.

Document that granting Edit or Write does not automatically restrict operations to test directories.

Do not use bypassPermissions.

Do not broadly approve unrestricted Bash or MCP execution.

Do not add unsafe permission rules.

Verify that skill integration remains functional with the selected tool restrictions.

Record which boundaries are technically enforced and which remain instruction-level constraints.

## 3. Correct minor documentation inconsistencies

Update current documentation where necessary:

- Distinguish 390px, 768px and 1440px validation widths from CSS breakpoints.
- Preserve the approved context-dependent ProductGrid layout.
- Do not describe four desktop columns as a universal ProductGrid requirement.
- Distinguish manual-equivalent tests from actual subagent invocations.
- Correct the headless browser description according to actual MCP configuration.
- Correct WCAG 2.4.11 and 2.4.13 terminology where relevant.

Preserve historical result files.

Do not reopen the approved Design System.

## 4. Inspect Playwright MCP configuration

Inspect the actual root .mcp.json.

Verify:

- Server identifier.
- Transport.
- Executable.
- Package name.
- Actual package version where discoverable.
- Browser selection.
- Browser launch arguments.
- Headless or headed mode.
- Operating system.
- Browser installation status.
- MCP server connection status.
- Actual available browser tools.

Expected existing configuration uses @playwright/mcp and Firefox.

Do not change browser selection without a demonstrated need.

Prefer headless execution for reproducible automated smoke tests.

If configuration changes are necessary, document the reason and preserve unrelated MCP servers.

Consider pinning a verified working package version for reproducibility.

Do not invent the installed package version.

Do not disable browser security mechanisms merely to make the smoke test pass.

## 5. Verify actual MCP tool discovery

Use the installed Claude Code MCP management and tool discovery mechanisms.

Record actual evidence of:

- Playwright MCP server connection.
- Discovered tool names.
- Available tool schemas.
- Permission requirements.
- Browser capabilities.

Identify supported tools for:

- Browser navigation.
- Accessibility snapshot.
- Screenshot capture.
- Element interaction.
- Form input.
- Viewport resizing.
- Console inspection.
- Browser cleanup.

Do not assume that every tool listed in current online documentation exists in the installed version.

Do not count an npm package installation or MCP connection status as successful browser execution.

## 6. Create an isolated smoke-test fixture

Create:

structure/ai/mcp/smoke-test/index.html

Use plain HTML, CSS and JavaScript.

Do not use React or additional dependencies.

The fixture must contain:

- Page title: PCShop MCP Smoke Test.
- Accessible heading.
- Three theme selection controls.
- Default professional theme.
- Root data-theme attribute.
- Visible active theme indicator.
- Counter with initial value 0.
- Increment button.
- Accessible text input.
- Visible input value.
- Responsive layout.
- Visible focus indicators.
- No external network dependencies.

The fixture is infrastructure testing only.

It is not a production PCShop component or approved page implementation.

Do not add the fixture to production navigation.

Use a temporary local HTTP server bound to 127.0.0.1.

Select an available local port.

Do not expose the fixture publicly.

## 7. Execute actual browser smoke tests through MCP

Use actual MCP browser tool calls, not standalone Playwright scripts.

### Test A — Browser launch and navigation

Navigate to the local smoke-test fixture.

Verify:

- Successful browser launch.
- Successful navigation.
- Correct page title.
- Visible heading.

Record the actual tool call and result.

### Test B — Accessibility snapshot

Capture the available accessibility or page structure snapshot.

Verify:

- Heading.
- Theme controls.
- Increment button.
- Text input.

Record actual observed elements.

Do not equate an accessibility snapshot with WCAG compliance.

### Test C — Button interaction

Click Increment.

Verify that the displayed counter changes from 0 to 1.

Record evidence from the actual page.

### Test D — Text input

Enter:

PCShop MCP verification

Verify the displayed input value.

### Test E — Theme switching

Switch between professional, gaming and premium.

Verify:

- Active theme changes.
- The root data-theme attribute changes.
- Counter state remains 1.
- Input value remains unchanged.

This verifies the fixture only, not the future Zustand implementation.

### Test F — Responsive viewport

Resize the browser to:

- 390 × 844.
- 768 × 1024.
- 1440 × 900.

Verify actual viewport dimensions.

Inspect whether fixture controls remain visible and usable.

Do not claim the production application is responsive.

### Test G — Screenshot capture

Capture actual screenshots using the MCP screenshot tool.

Save the following evidence if supported:

- professional-1440.png
- gaming-1440.png
- premium-1440.png
- professional-768.png
- professional-390.png

Store them under:

structure/ai/mcp/smoke-test/screenshots/

Verify that screenshot files exist and are readable.

Record actual image dimensions.

Do not create simulated screenshots as substitutes.

### Test H — Browser console

Inspect available browser console output.

Report actual relevant errors or warnings.

If console inspection is unavailable, record NOT_TESTED.

### Test I — Cleanup

Close the smoke-test browser session using the supported mechanism.

Stop the temporary local HTTP server.

Do not terminate unrelated application processes.

Record actual cleanup results.

## 8. Confirm repository-local Skill invocation

In a fresh Claude Code session, verify:

- design-system
- react-component
- visual-review

Use actual supported invocation mechanisms.

### Design System

Resolve the primary Button token mapping for all three themes.

### React Component

Prepare a concise Button props and state contract.

Do not create React code.

### Visual Review

Perform a static review of the Button implementation brief.

Record actual discovery and activation evidence.

Distinguish:

- File exists.
- Discovered.
- Explicitly invoked.
- Automatically selected.
- Instructions manually read.

Do not claim automatic selection unless separately observed.

If a session restart is required, provide exact manual instructions and preserve pending status until verified.

## 9. Confirm actual subagent discovery and invocation

Verify all seven custom agents using supported Claude Code mechanisms.

Use actual delegated agent calls rather than role simulation in the main conversation.

Run small controlled tasks based on Step 28 smoke-test scenarios.

### UI Designer

Return a concise ProductCard design breakdown.

### Design System Architect

Resolve Button tokens and run authorized deterministic validators.

### Frontend Architect

Return a concise ProductCard implementation plan.

### Frontend Developer

Return a planning-only Button implementation brief.

Do not authorize application source changes.

### Code Reviewer

Review the ProductCard implementation plan for one or more evidence-based architectural issues.

Do not invent defects if none are found.

### QA Engineer

Return a concise Button and ProductCard test plan.

### Visual Reviewer

Perform a static review and, if MCP prerequisites are verified, an actual browser review of the isolated smoke-test fixture.

For every agent record:

- Agent identifier.
- Actual invocation evidence.
- Assigned task.
- Observed output.
- Tools actually used.
- Available context evidence.
- Completion status.
- Limitations.

Do not claim context isolation was empirically verified without supporting evidence.

Do not fabricate agent invocation results.

## 10. Verify Visual Reviewer MCP access

Successful Playwright MCP execution from the main Claude Code session does not automatically establish MCP access from a subagent.

Delegate a controlled browser task to visual-reviewer.

The agent must:

- Open the local smoke-test fixture through MCP.
- Inspect the page.
- Capture a screenshot.
- Report observed browser state.
- Return a structured review result.

If required browser tools are unavailable to the subagent:

- Record the actual limitation.
- Inspect supported tool restrictions and MCP integration mechanisms.
- Apply a minimal authorized configuration correction if possible.
- Retest after any required session reload.

If direct subagent MCP access remains unavailable, document a fallback in which the main agent captures browser evidence and passes it to the Visual Reviewer.

Do not describe the fallback as direct subagent MCP execution.

## 11. Verify permission architecture

Inspect actual agent tool allowlists after configuration corrections.

Confirm that read-only agent definitions do not expose source-editing tools.

Where supported, inspect actual available agent tools.

Distinguish verified tool restrictions from assumed restrictions.

Do not test permissions by modifying or deleting production files.

Verify that:

- Code Reviewer remains read-only.
- UI Designer remains read-only.
- Frontend Architect remains read-only.
- Visual Reviewer has only the tools required for review.
- Design System Architect can run authorized validators.
- Frontend Developer and QA Engineer retain appropriate future implementation capabilities.

Record remaining instruction-level limitations.

## 12. Run existing deterministic validation

Run from structure/design/tokens/validation/:

- python token_resolver.py
- python validate_contrast.py
- python test_validation.py -q

Use python3 where required by the environment.

Record actual command output and exit codes.

Do not force results to match previous counts.

Do not redesign validators during this task.

Preserve TD-02 partial status unless its remaining acceptance criteria have actually been met.

## 13. Create runtime verification documentation

Create:

structure/ai/mcp/smoke-test/README.md

structure/ai/mcp/smoke-test/results.md

structure/ai/mcp/smoke-test/tool-evidence.md

Document:

- Actual fixture.
- Server startup command.
- Actual local URL.
- MCP configuration.
- Browser and package information.
- Executed tool calls.
- Observed results.
- Screenshot inventory.
- Browser interaction results.
- Cleanup.
- Known limitations.
- Reproduction instructions.

Update:

structure/ai/mcp/playwright.md

structure/ai/agents/smoke-tests.md

structure/ai/agents/agent-matrix.md

Record actual runtime verification evidence separately from previous manual-equivalent evaluations.

Do not overwrite historical observations.

## 14. Define verification status matrix

For each Skill, subagent and MCP capability, use appropriate statuses:

- CONFIGURED
- DISCOVERED
- INVOKED
- VERIFIED
- FAILED
- NOT_TESTED
- BLOCKED

Do not mark a capability VERIFIED solely because its configuration file exists.

Record individual statuses for:

- Three custom Skills.
- Seven custom subagents.
- MCP server connection.
- Browser navigation.
- Accessibility snapshot.
- Screenshot capture.
- Browser interaction.
- Viewport resizing.
- Visual Reviewer direct MCP access.
- Runtime tool restrictions.

## 15. Update technical debt

Update structure/ai/technical-debt.md.

TD-04 may be marked resolved only after actual successful MCP browser execution.

Record separately whether direct Visual Reviewer MCP access is verified.

Preserve:

- TD-02: Remaining component token reference validation limitation.
- TD-03: Production browser-dependent design verification.
- TD-05: Currency convention.

Successful fixture testing does not resolve production accessibility or responsive verification.

## 16. Update project documentation

Update:

- CLAUDE.md where necessary.
- structure/ai/environment.md
- structure/ai/context-engineering.md
- structure/ai/skills/README.md
- structure/ai/agents/README.md
- structure/plan_ai_workflow.md
- structure/progress.md

Record:

- Corrected agent tool restrictions.
- Actual Skill invocation status.
- Actual subagent invocation status.
- Actual Playwright MCP runtime status.
- Actual Visual Reviewer browser access status.
- Remaining technical debt.
- Step 29 completion status.
- Step 30 — Multi-Agent Workflow readiness.

Do not mark Phase 2 closed yet.

## 17. Constraints

- Validate the existing AI environment.
- Do not implement the React frontend.
- Do not initialize frontend dependencies.
- Do not modify backend code or API contracts.
- Do not change approved Design System values.
- Do not create additional custom agents.
- Do not introduce experimental Agent Teams.
- Do not install unrelated plugins or dependencies.
- Do not disable security protections to bypass browser problems.
- Do not broaden permissions unnecessarily.
- Do not fabricate MCP calls or browser results.
- Do not substitute standalone Playwright execution for MCP verification.
- Do not fabricate screenshots.
- Do not fabricate Skill or subagent activation.
- Do not claim verified production accessibility or responsive behavior.
- Preserve historical execution reports.
- Write documentation in English.

## 18. Save execution report

Write:

structure/steps/phase02-ai_development_environment/result29.md

Include:

1. Task objective.
2. Verified prerequisites.
3. Step 28 review corrections.
4. Actual agent tool restrictions.
5. Actual MCP configuration.
6. MCP server and browser discovery.
7. Smoke-test fixture.
8. Actual browser tool calls and results.
9. Screenshot inventory.
10. Actual Skill invocation evidence.
11. Actual subagent invocation evidence.
12. Visual Reviewer MCP integration.
13. Permission verification.
14. Deterministic validator results.
15. Updated verification status matrix.
16. Technical debt status.
17. Created and modified files.
18. Remaining blockers and limitations.
19. Readiness for Step 30.
20. Task completion status.

If runtime verification cannot be completed, report PARTIAL or BLOCKED as appropriate.

Stop after Step 29.

Do not implement Multi-Agent Workflow or start frontend development automatically.