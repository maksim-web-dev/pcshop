/**
 * Showcase root — development-only component showcase.
 *
 * Production builds exclude this module because the import() calls are
 * inside import.meta.env.DEV ternaries in App.tsx — Rollup dead-code
 * eliminates the false (production) branch.
 *
 * Routes registered in App.tsx:
 *   /showcase             → ShowcaseIndex
 *   /showcase/*           → ComponentDetail (handles all group/component paths)
 */

export { ShowcaseIndex } from './pages/ShowcaseIndex';
export { ComponentDetail } from './pages/ComponentDetail';