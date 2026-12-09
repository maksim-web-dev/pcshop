import { HeroBanner } from '../../components/domain/HeroBanner';
import type { ScenarioDef } from '../types';

const heroBannerScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Default',
    description: 'Hero banner with headline, subheadline, and primary CTA. No background image.',
    render: () => (
      <HeroBanner
        headline="Build Your Perfect PC"
        subheadline="Laptops, components, and peripherals — hardware you can trust, clearly specified."
        ctaLabel="Shop Now"
        ctaHref="/catalog"
      />
    ),
  },
  {
    id: 'with-secondary-cta',
    label: 'With secondary CTA',
    description: 'Hero banner with both primary and secondary CTAs (Professional theme usage).',
    render: () => (
      <HeroBanner
        headline="Build Your Perfect PC"
        subheadline="Laptops, components, and peripherals — hardware you can trust, clearly specified."
        ctaLabel="Shop Now"
        ctaHref="/catalog"
        secondaryCta={{ label: 'Browse All Products', href: '/catalog' }}
      />
    ),
  },
  {
    id: 'headline-only',
    label: 'Headline only',
    description: 'Minimal hero — headline and CTA only, no subheadline.',
    render: () => (
      <HeroBanner
        headline="Crafted for Performance"
        ctaLabel="Shop Laptops"
        ctaHref="/catalog"
      />
    ),
  },
];

export default heroBannerScenarios;
