import type { ViewportPreset } from './types';

/**
 * Approved showcase container preview widths.
 *
 * IMPORTANT: These control the preview *container* width, NOT the actual
 * browser viewport. CSS media queries respond to the browser viewport, not
 * the container. For true responsive verification use Playwright with
 * actual viewport resizing (browser_resize).
 */
export const VIEWPORT_PRESETS: ViewportPreset[] = [
  { label: 'Mobile S', width: 375, widthLabel: '375px' },
  { label: 'Mobile M', width: 390, widthLabel: '390px' },
  { label: 'Mobile L', width: 428, widthLabel: '428px' },
  { label: 'Tablet', width: 768, widthLabel: '768px' },
  { label: 'Desktop', width: 1280, widthLabel: '1280px' },
  { label: 'Wide', width: 1440, widthLabel: '1440px' },
  { label: 'Full', width: 0, widthLabel: 'Full' },
] as const;

export const DEFAULT_VIEWPORT_WIDTH = 0; // Full (no container constraint)