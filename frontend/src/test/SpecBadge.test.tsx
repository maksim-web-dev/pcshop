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

describe('SpecBadge — professional theme', () => {
  it('renders GPU, RAM, and CPU badges', () => {
    render(<SpecBadge parameters={PARAMS} theme="professional" />);
    expect(screen.getByText('GPU: NVIDIA RTX 3080')).toBeInTheDocument();
    expect(screen.getByText('RAM: 32 GB')).toBeInTheDocument();
    expect(screen.getByText('CPU: Intel Core i9')).toBeInTheDocument();
  });

  it('does not render non-spec-badge parameters', () => {
    render(<SpecBadge parameters={PARAMS} theme="professional" />);
    expect(screen.queryByText(/Display/)).not.toBeInTheDocument();
  });

  it('formats value with unit as "Name: value unit"', () => {
    render(<SpecBadge parameters={PARAMS} theme="professional" />);
    expect(screen.getByText('RAM: 32 GB')).toBeInTheDocument();
  });

  it('formats value without unit as "Name: value"', () => {
    render(<SpecBadge parameters={PARAMS} theme="professional" />);
    expect(screen.getByText('GPU: NVIDIA RTX 3080')).toBeInTheDocument();
  });
});

describe('SpecBadge — premium theme', () => {
  it('renders GPU and RAM badges (not CPU)', () => {
    render(<SpecBadge parameters={PARAMS} theme="premium" />);
    expect(screen.getByText('GPU: NVIDIA RTX 3080')).toBeInTheDocument();
    expect(screen.getByText('RAM: 32 GB')).toBeInTheDocument();
    expect(screen.queryByText(/CPU/)).not.toBeInTheDocument();
  });
});

describe('SpecBadge — gaming theme', () => {
  it('renders GPU and RAM badges (not CPU)', () => {
    render(<SpecBadge parameters={PARAMS} theme="gaming" />);
    expect(screen.getByText('GPU: NVIDIA RTX 3080')).toBeInTheDocument();
    expect(screen.getByText('RAM: 32 GB')).toBeInTheDocument();
    expect(screen.queryByText(/CPU/)).not.toBeInTheDocument();
  });
});

describe('SpecBadge — edge cases', () => {
  it('returns null when no matching parameters', () => {
    const { container } = render(<SpecBadge parameters={[{ key: 'display', name: 'Display', unit: 'Hz', value: '144' }]} theme="professional" />);
    expect(container.firstChild).toBeNull();
  });

  it('returns null for empty parameters array', () => {
    const { container } = render(<SpecBadge parameters={[]} theme="gaming" />);
    expect(container.firstChild).toBeNull();
  });

  it('matches keys case-insensitively — "GPU" key matches "gpu" target', () => {
    const params: ProductParameter[] = [{ key: 'GPU', name: 'GPU', unit: null, value: 'RTX 3090' }];
    render(<SpecBadge parameters={params} theme="gaming" />);
    expect(screen.getByText('GPU: RTX 3090')).toBeInTheDocument();
  });

  it('renders only GPU when RAM is absent', () => {
    render(<SpecBadge parameters={GPU_ONLY} theme="premium" />);
    expect(screen.getByText('GPU: NVIDIA RTX 3080')).toBeInTheDocument();
    expect(screen.queryByText(/RAM/)).not.toBeInTheDocument();
  });
});
