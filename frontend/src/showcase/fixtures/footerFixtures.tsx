/**
 * Footer showcase scenarios.
 *
 * Footer is a stateless CSS-token-driven component with no store/router deps.
 * All theme differences are achieved via CSS custom properties.
 */

import { Footer } from '../../components/app-shell/Footer';
import type { ScenarioDef } from '../types';

export const footerScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Default',
    description: 'Footer with Home and Catalog navigation links and copyright notice.',
    render: () => <Footer />,
    instructions: 'Dark background from --color-bg-footer token. Text uses --color-text-footer and --color-text-footer-muted. Same structure across all three themes — only CSS token values differ.',
  },
];

export default footerScenarios;