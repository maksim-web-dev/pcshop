import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HeroBanner } from '../components/domain/HeroBanner';

function renderHero(props: Parameters<typeof HeroBanner>[0]) {
  return render(
    <MemoryRouter>
      <HeroBanner {...props} />
    </MemoryRouter>,
  );
}

describe('HeroBanner', () => {
  it('renders a section landmark', () => {
    renderHero({ headline: 'Build Your PC', ctaLabel: 'Shop Now', ctaHref: '/catalog' });
    expect(document.querySelector('section')).toBeInTheDocument();
  });

  it('renders h1 with the headline text', () => {
    renderHero({ headline: 'Build Your PC', ctaLabel: 'Shop Now', ctaHref: '/catalog' });
    expect(screen.getByRole('heading', { level: 1, name: 'Build Your PC' })).toBeInTheDocument();
  });

  it('h1 has an id used by aria-labelledby on the section', () => {
    renderHero({ headline: 'Build Your PC', ctaLabel: 'Shop Now', ctaHref: '/catalog' });
    const h1 = screen.getByRole('heading', { level: 1 });
    const headingId = h1.getAttribute('id');
    expect(headingId).toBeTruthy();
    const section = document.querySelector('section');
    expect(section).toHaveAttribute('aria-labelledby', headingId!);
  });

  it('renders subheadline when provided', () => {
    renderHero({
      headline: 'Build Your PC',
      subheadline: 'Hardware you can trust.',
      ctaLabel: 'Shop Now',
      ctaHref: '/catalog',
    });
    expect(screen.getByText('Hardware you can trust.')).toBeInTheDocument();
  });

  it('does not render subheadline when omitted', () => {
    renderHero({ headline: 'Build Your PC', ctaLabel: 'Shop Now', ctaHref: '/catalog' });
    expect(document.querySelector('p')).not.toBeInTheDocument();
  });

  it('renders primary CTA as a link with correct href', () => {
    renderHero({ headline: 'Build Your PC', ctaLabel: 'Shop Now', ctaHref: '/catalog' });
    const link = screen.getByRole('link', { name: 'Shop Now' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/catalog');
  });

  it('primary CTA has btn-primary class', () => {
    renderHero({ headline: 'Build Your PC', ctaLabel: 'Shop Now', ctaHref: '/catalog' });
    const link = screen.getByRole('link', { name: 'Shop Now' });
    expect(link.className).toContain('btn-primary');
  });

  it('renders secondary CTA when provided', () => {
    renderHero({
      headline: 'Build Your PC',
      ctaLabel: 'Shop Now',
      ctaHref: '/catalog',
      secondaryCta: { label: 'Browse All', href: '/catalog' },
    });
    expect(screen.getByRole('link', { name: 'Browse All' })).toBeInTheDocument();
  });

  it('does not render secondary CTA when omitted', () => {
    renderHero({ headline: 'Build Your PC', ctaLabel: 'Shop Now', ctaHref: '/catalog' });
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });

  it('renders image when backgroundImageUrl provided', () => {
    renderHero({
      headline: 'Build Your PC',
      ctaLabel: 'Shop Now',
      ctaHref: '/catalog',
      backgroundImageUrl: 'https://example.com/hero.jpg',
      backgroundImageAlt: 'Gaming laptop',
    });
    const img = screen.getByRole('img', { name: 'Gaming laptop' });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', 'https://example.com/hero.jpg');
  });

  it('img has width and height attributes when provided', () => {
    renderHero({
      headline: 'Build Your PC',
      ctaLabel: 'Shop Now',
      ctaHref: '/catalog',
      backgroundImageUrl: 'https://example.com/hero.jpg',
      backgroundImageAlt: 'Gaming laptop',
      backgroundImageWidth: 1200,
      backgroundImageHeight: 720,
    });
    const img = document.querySelector('img');
    expect(img).toHaveAttribute('width', '1200');
    expect(img).toHaveAttribute('height', '720');
  });

  it('does not render image when backgroundImageUrl omitted', () => {
    renderHero({ headline: 'Build Your PC', ctaLabel: 'Shop Now', ctaHref: '/catalog' });
    expect(document.querySelector('img')).not.toBeInTheDocument();
  });

  it('image uses empty alt when backgroundImageAlt omitted', () => {
    renderHero({
      headline: 'Build Your PC',
      ctaLabel: 'Shop Now',
      ctaHref: '/catalog',
      backgroundImageUrl: 'https://example.com/hero.jpg',
    });
    const img = document.querySelector('img');
    expect(img).toHaveAttribute('alt', '');
  });
});
