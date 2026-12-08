# Task 3.6b — Fix Component Showcase Routing

Investigate and fix the Component Showcase routing issue in the running Docker environment.

## Observed behavior

The following URLs work:

- http://localhost:3000/
- http://localhost:3000/dev/api
- http://localhost:3000/dev/tokens

The following URL renders the React NotFoundPage:

- http://localhost:3000/showcase

## Tasks

1. Inspect the actual frontend/src/App.tsx and showcase route configuration.
2. Compare local source files with files inside the running frontend container.
3. Inspect Docker Compose configuration, bind mounts, Vite configuration and container startup commands.
4. Identify the actual root cause before modifying files.
5. Implement the minimum necessary correction.
6. Verify the following URLs using actual HTTP requests and Playwright MCP:
   - /showcase
   - /showcase/shell/theme-switcher
   - /showcase/primitives/button
   - /dev/api
   - /dev/tokens
7. Verify direct navigation and browser reload.
8. Preserve development-only route restrictions in production builds.
9. Execute affected automated tests.
10. Save the root cause, corrections and actual verification results in result36b.md.

Do not delete PostgreSQL volumes.
Do not modify backend business logic.
Do not implement new components.
Do not start Phase 4.