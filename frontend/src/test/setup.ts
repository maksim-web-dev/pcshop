import '@testing-library/jest-dom';

// NavigationDrawer and Header use window.matchMedia; jsdom does not implement it.
// Tests that need fine-grained control override this in their own beforeEach.
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});