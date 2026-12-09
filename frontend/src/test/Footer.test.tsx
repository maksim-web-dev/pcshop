import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Footer } from '../components/app-shell/Footer';

// ── Landmark ──────────────────────────────────────────────────────────────────

describe('Footer — landmark', () => {
  it('renders footer element with role="contentinfo"', () => {
    render(<Footer />);
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('has footer navigation with aria-label="Footer navigation"', () => {
    render(<Footer />);
    expect(
      screen.getByRole('navigation', { name: 'Footer navigation' }),
    ).toBeInTheDocument();
  });
});

// ── Navigation links ──────────────────────────────────────────────────────────

describe('Footer — navigation links', () => {
  it('renders Home link', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
  });

  it('renders Catalog link', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'Catalog' })).toBeInTheDocument();
  });

  it('Home link has correct href "/"', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
  });

  it('Catalog link has correct href "/catalog"', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'Catalog' })).toHaveAttribute('href', '/catalog');
  });
});

// ── Copyright ─────────────────────────────────────────────────────────────────

describe('Footer — copyright', () => {
  it('renders copyright notice', () => {
    render(<Footer />);
    expect(screen.getByText(/PCShop\. All rights reserved/)).toBeInTheDocument();
  });

  it('copyright includes current year', () => {
    render(<Footer />);
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });
});