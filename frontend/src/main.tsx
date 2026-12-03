import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';
import './index.css';
import { useThemeStore } from './store/themeStore';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

// ── Single DOM synchronization mechanism ─────────────────────────────────────
// Subscribe to themeStore and keep document.documentElement.dataset.theme in sync.
// A single subscription here avoids duplicated effects inside individual components.
// Initial sync aligns the DOM attribute with the runtime store (which reads localStorage).
// React StrictMode does not affect this subscription since it is not a React effect.
function syncThemeToDom(theme: string): void {
  document.documentElement.dataset.theme = theme;
}

// Apply initial store value (may differ from bootstrap if localStorage was unavailable)
syncThemeToDom(useThemeStore.getState().theme);

// Subscribe to future changes — returns an unsubscribe function (not called at top-level
// since this subscription should live for the application lifetime).
useThemeStore.subscribe((state) => {
  syncThemeToDom(state.theme);
});

// ── Mount ─────────────────────────────────────────────────────────────────────

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element #root not found in index.html');
}

ReactDOM.createRoot(rootElement).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);