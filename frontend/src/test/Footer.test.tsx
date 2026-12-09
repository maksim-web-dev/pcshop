import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Footer } from '../components/app-shell/Footer';

function renderFooter() {
  return render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>,
  );
}

// ── Landmark ──────────────────────────────────────────────────────────────────

describe('Footer — landmark', () => {
  it('renders footer element with role="contentinfo"', () => {
    renderFooter();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('has footer navigation with aria-label="Footer navigation"', () => {
    renderFooter();
    expect(
      screen.getByRole('navigation', { name: 'Footer navigation' }),
    ).toBeInTheDocument();
  });
});

// ── Navigation links ──────────────────────────────────────────────────────────

describe('Footer — navigation links', () => {
  it('renders Home link', () => {
    renderFooter();
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
  });

  it('renders Catalog link', () => {
    renderFooter();
    expect(screen.getByRole('link', { name: 'Catalog' })).toBeInTheDocument();
  });

  it('Home link has correct href "/"', () => {
    renderFooter();
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
  });

  it('Catalog link has correct href "/catalog"', () => {
    renderFooter();
    expect(screen.getByRole('link', { name: 'Catalog' })).toHaveAttribute('href', '/catalog');
  });
});

// ── Copyright ─────────────────────────────────────────────────────────────────

describe('Footer — copyright', () => {
  it('renders copyright notice', () => {
    renderFooter();
    expect(screen.getByText(/PCShop\. All rights reserved/)).toBeInTheDocument();
  });

  it('copyright includes current year', () => {
    renderFooter();
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });
});