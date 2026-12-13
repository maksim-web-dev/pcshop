import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SpecBadge } from '../components/domain/SpecBadge';
import type { ProductParameter } from '../types/api';

const PARAMS: ProductParameter[] = [
  { key: 'gpu',  name: 'GPU',  unit: null, value: 'NVIDIA RTX 3080' },
  { key: 'ram',  name: 'RAM',  unit: 'GB', value: '32' },
  { key: 'cpu',  name: 'CPU',  unit: null, value: 'Intel Core i9' },
  { key: 'display', name: 'Display', unit: 'Hz', value: '144' },
];

const GPU_ONLY: ProductParameter[] = [
  { key: 'gpu', name: 'GPU', unit: null, value: 'NVIDIA RTX 3080' },
];

// CPU badge visibility is theme-controlled via --spec-badge-cpu-display CSS token
// (professional: visible, premium/gaming: hidden). JSDOM does not apply CSS, so
// all badge text is always findable in the DOM regardless of theme context.

describe('SpecBadge', () => {
  it('renders GPU, RAM, and CPU badges in DOM', () => {
    render(<SpecBadge parameters={PARAMS} />);
    expect(screen.getByText('GPU: NVIDIA RTX 3080')).toBeInTheDocument();
    expect(screen.getByText('RAM: 32 GB')).toBeInTheDocument();
    expect(screen.getByText('CPU: Intel Core i9')).toBeInTheDocument();
  });

  it('CPU badge wrapper has spec-badge-cpu class for CSS visibility control', () => {
    render(<SpecBadge parameters={PARAMS} />);
    const cpuText = screen.getByText('CPU: Intel Core i9');
    expect(cpuText.closest('.spec-badge-cpu')).toBeInTheDocument();
  });

  it('GPU and RAM badges are not wrapped in spec-badge-cpu', () => {
    render(<SpecBadge parameters={PARAMS} />);
    expect(screen.getByText('GPU: NVIDIA RTX 3080').closest('.spec-badge-cpu')).toBeNull();
    expect(screen.getByText('RAM: 32 GB').closest('.spec-badge-cpu')).toBeNull();
  });

  it('does not render non-spec-badge parameters', () => {
    render(<SpecBadge parameters={PARAMS} />);
    expect(screen.queryByText(/Display/)).not.toBeInTheDocument();
  });

  it('formats value with unit as "Name: value unit"', () => {
    render(<SpecBadge parameters={PARAMS} />);
    expect(screen.getByText('RAM: 32 GB')).toBeInTheDocument();
  });

  it('formats value without unit as "Name: value"', () => {
    render(<SpecBadge parameters={PARAMS} />);
    expect(screen.getByText('GPU: NVIDIA RTX 3080')).toBeInTheDocument();
  });

  it('returns null when no matching parameters', () => {
    const { container } = render(
      <SpecBadge parameters={[{ key: 'display', name: 'Display', unit: 'Hz', value: '144' }]} />,
    );
    expect(container.firstChild).toBeNull();
  });

  it('returns null for empty parameters array', () => {
    const { container } = render(<SpecBadge parameters={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it('matches keys case-insensitively', () => {
    const params: ProductParameter[] = [{ key: 'GPU', name: 'GPU', unit: null, value: 'RTX 3090' }];
    render(<SpecBadge parameters={params} />);
    expect(screen.getByText('GPU: RTX 3090')).toBeInTheDocument();
  });

  it('renders only GPU when RAM and CPU are absent', () => {
    render(<SpecBadge parameters={GPU_ONLY} />);
    expect(screen.getByText('GPU: NVIDIA RTX 3080')).toBeInTheDocument();
    expect(screen.queryByText(/RAM/)).not.toBeInTheDocument();
  });
});