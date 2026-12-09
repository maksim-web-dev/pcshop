/**
 * Pagination showcase scenarios.
 */

import { Pagination } from '../../components/domain/Pagination';
import type { ScenarioDef } from '../types';

export const paginationScenarios: ScenarioDef[] = [
  {
    id: 'first-page',
    label: 'First page (prev disabled)',
    description: 'Page 1 of 10 — previous button disabled.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <Pagination currentPage={1} totalPages={10} onPageChange={() => {}} />
      </div>
    ),
    instructions: 'Prev aria-disabled="true". Ellipsis after page 2. Next enabled.',
  },
  {
    id: 'middle-page',
    label: 'Middle page (both enabled)',
    description: 'Page 5 of 10 — both prev and next enabled, ellipsis on both sides.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <Pagination currentPage={5} totalPages={10} onPageChange={() => {}} />
      </div>
    ),
    instructions: 'Pages: 1 … 4 5 6 … 10. Current page has bg-action-primary.',
  },
  {
    id: 'last-page',
    label: 'Last page (next disabled)',
    description: 'Page 10 of 10 — next button disabled.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <Pagination currentPage={10} totalPages={10} onPageChange={() => {}} />
      </div>
    ),
    instructions: 'Next aria-disabled="true". Ellipsis before page 9. Prev enabled.',
  },
  {
    id: 'few-pages',
    label: 'Few pages (no ellipsis)',
    description: 'Page 2 of 4 — all pages visible, no ellipsis needed.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <Pagination currentPage={2} totalPages={4} onPageChange={() => {}} />
      </div>
    ),
    instructions: 'Pages: 1 2 3 4. No ellipsis.',
  },
  {
    id: 'single-page',
    label: 'Single page (renders null)',
    description: 'totalPages=1 — Pagination renders nothing.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
          (Pagination returns null when totalPages ≤ 1 — nothing rendered below)
        </p>
        <Pagination currentPage={1} totalPages={1} onPageChange={() => {}} />
      </div>
    ),
    instructions: 'No nav rendered. Expected.',
  },
];

export default paginationScenarios;