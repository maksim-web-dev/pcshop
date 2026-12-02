# React Component Skill — Testing Workflow

Testing strategy, test selection criteria, execution requirements, and handling of unavailable test infrastructure. Reference document for the react-component skill.

Authoritative source: `structure/plan_frontend_testing.md`

---

## Testing Stack (Planned — Not Yet Installed)

| Layer | Tool | Scope |
|-------|------|-------|
| Unit / Integration | Vitest + React Testing Library | Components, hooks, utilities |
| E2E (functional) | Playwright | Key user flows |
| Visual regression | Playwright | 36 baseline screenshots (3 themes × 4 pages × 3 viewports) |
| Accessibility | axe-core (via Playwright) | All pages, all themes |
| Performance | Lighthouse (via Playwright) | CatalogPage only |

**Phase 2 status:** Frontend is not initialized (`frontend/` is empty). No `package.json`, no `node_modules`. Vitest, RTL, and Playwright tests cannot be executed until Phase 3.

**Available now:** Python validation suite (`test_validation.py` — 25 tests) for token and contrast validation.

---

## Test Selection by Component Type

### UI Primitives (`components/ui/`)

Apply tests for all relevant categories:

| Category | Description | Priority |
|----------|-------------|----------|
| Rendering | Default render, all variants, all sizes | Required |
| Props | Required props validate, optional props apply defaults | Required |
| User interactions | Click, focus, keyboard activation | Required |
| Callbacks | `onClick`, `onChange` called with correct arguments | Required |
| Keyboard behavior | Tab focus, Enter/Space activation, Escape dismissal | Required |
| Disabled state | Native `disabled` or `aria-disabled` behavior as applicable | Required |
| Loading state | `aria-busy`, loading text, duplicate submission prevented | Required |
| Accessible names | Rendered accessible name matches expectation | Required |
| ARIA roles | Correct roles on custom ARIA patterns (listbox, option, etc.) | Required |
| Conditional rendering | Renders nothing / empty state / error state as appropriate | Required |
| Snapshot | One snapshot per stable UI variant (do not snapshot every state) | Selective |

### Domain Components

Same as UI primitives, plus:

| Category | Description | Priority |
|----------|-------------|----------|
| Data rendering | Backend DTO fields render correctly | Required |
| Empty / error / loading states | All three handled explicitly | Required |
| State preservation | Theme switch does not reset domain state | Required |
| Integration | Component connected to hook renders correct data | Required for domain |

### Hooks

| Category | Description | Priority |
|----------|-------------|----------|
| Return value | Returns correct initial state | Required |
| State updates | State changes on action | Required |
| Side effects | Calls correct API service with correct params | Required |
| Error handling | Error state populated on API failure | Required |

---

## Test Writing Rules (Vitest + RTL)

```ts
// Prefer user-observable behavior
test('displays loading spinner while fetching', async () => {
  render(<ProductCard productId="1" />);
  expect(screen.getByRole('status')).toBeInTheDocument(); // aria-busy spinner
});

// Not implementation detail
test('sets isLoading state to true', () => { /* avoid */ });
```

**Rules:**
- Test what users see and interact with, not implementation details.
- Use RTL queries by role, label, or text content — not by CSS selector or component internals.
- Each `ui/` component must have at least one snapshot test for its default state.
- Do not prescribe snapshot tests for every variant — they create maintenance burden.
- Mock at system boundaries: API services, router, Zustand stores.
- Use `renderHook` for testing hooks in isolation.

**File convention:**
```
frontend/src/components/ui/Button/
├── Button.tsx
├── Button.test.tsx       # unit tests
└── index.ts
```

---

## Disabled and Loading State Tests

These are required for all interactive components:

```ts
test('disabled button is not clickable', async () => {
  const onClick = vi.fn();
  render(<Button disabled onClick={onClick}>Click</Button>);
  await userEvent.click(screen.getByRole('button'));
  expect(onClick).not.toHaveBeenCalled();
});

test('aria-disabled button remains focusable but suppresses activation', async () => {
  const onClick = vi.fn();
  render(<Button aria-disabled="true" onClick={() => {}}>Submit</Button>);
  const btn = screen.getByRole('button');
  expect(btn).not.toHaveAttribute('disabled');
  expect(btn).toHaveAttribute('aria-disabled', 'true');
  // Click should be suppressed by the component's internal handler
  await userEvent.click(btn);
  expect(onClick).not.toHaveBeenCalled();
});

test('loading button announces state to screen readers', () => {
  render(<Button isLoading>Add to Cart</Button>);
  expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
  expect(screen.getByText(/adding/i)).toBeInTheDocument(); // loading label
});
```

---

## Accessibility Tests

RTL-based accessibility checks (Phase 3+):

```ts
import { axe } from 'jest-axe';

test('Button has no axe violations', async () => {
  const { container } = render(<Button>Click</Button>);
  expect(await axe(container)).toHaveNoViolations();
});
```

Playwright-based accessibility scans (Phase 5+):
- 12 scans: 4 pages × 3 themes
- `critical` and `serious` violations block merge

---

## Execution Requirements

### During Phase 2 (current)
- Python token validation: `python3 structure/design/tokens/validation/test_validation.py` — 25 tests must pass
- No frontend tests can run until `frontend/package.json` exists

### During Phase 3 (after frontend initialization)
```
cd frontend
npx tsc --noEmit          # TypeScript compile check — must exit 0
npm test                  # Vitest + RTL — all tests must pass
```

### During Phase 5 (after full implementation)
```
cd frontend
npx playwright test       # E2E + visual regression
npx playwright test --update-snapshots  # Update baselines (human review required)
```

---

## Handling Unavailable Test Infrastructure

When frontend test infrastructure is not available:

1. **Document** which tests are planned but cannot run.
2. **Enumerate** the test cases that would cover the component.
3. **Report** the blocker explicitly: "Frontend not initialized — Vitest tests cannot run."
4. **Execute** the available Python validation suite and report its results.
5. **Do not claim** that tests passed when they were not executed.

Example reporting format:
```
Frontend test infrastructure: NOT AVAILABLE (Phase 2 — frontend not initialized)
Planned test count for Button: 12 test cases (rendering × 3 variants, interaction × 4, 
  accessibility × 3, disabled/loading × 2)
Available validation: Python suite — 25/25 PASS (token resolver + contrast validator)
```

---

## Visual Regression Testing

Baseline screenshots are captured from the **running frontend application**, not from Stitch exports.

- 36 baselines required: 3 themes × 4 pages × 3 viewports (390/768/1440px)
- Captured via `npx playwright test` with `fullPage: true`
- Animations disabled during capture via `page.addStyleTag()`
- Fonts loaded with `font-display: block`; Playwright waits for `networkidle`
- Baselines committed to `frontend/tests/e2e/screenshots/` grouped by `theme/page/viewport.png`
- Human approval required before committing new baselines

**Do not use Stitch PNG files as Playwright screenshot baselines.** They are not at a known viewport width.

---

## State Preservation Tests

Required for theme switching and viewport resize:

```ts
test('filters remain active after theme switch', async () => {
  // Apply filter
  // Switch theme
  // Assert: same filters still active, same products visible
});

test('cart count preserved after theme switch', async () => {
  // Add item to cart
  // Switch theme
  // Assert: cart count unchanged
});
```

Covered by Playwright E2E tests in Phase 5. Document as planned in Phase 2.
