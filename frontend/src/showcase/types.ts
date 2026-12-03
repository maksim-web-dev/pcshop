import type { ReactNode } from 'react';

/** Route segment and registry key for a component group. */
export type ComponentGroup = 'primitives' | 'shell' | 'product' | 'sections';

/** Implementation status of a component in the registry. */
export type ComponentStatus = 'planned' | 'implemented' | 'partially-verified' | 'verified';

/** A single showcase scenario — describes one meaningful state of a component. */
export interface ScenarioDef {
  /** URL-safe identifier used in screenshot naming. */
  id: string;
  /** Human-readable label shown in the showcase UI. */
  label: string;
  /** Short description of what this scenario demonstrates. */
  description?: string;
  /** Render function. Only present for implemented components. */
  render?: () => ReactNode;
  /** Interaction instructions for keyboard / focus scenarios. */
  instructions?: string;
}

/** A single entry in the component registry. */
export interface ComponentEntry {
  /** Stable URL-safe identifier matching the route :component param. */
  id: string;
  /** Display name shown in navigation and headings. */
  name: string;
  /** Component catalog number (1–43). */
  catalogNumber: number;
  /** Component group determining the route prefix. */
  group: ComponentGroup;
  /** Link to the authoritative specification file. */
  specRef: string;
  /** Current implementation status. */
  status: ComponentStatus;
  /**
   * Available scenarios. Only present when status !== 'planned'.
   * Planned entries carry no scenarios — do not add placeholder renders.
   */
  scenarios?: ScenarioDef[];
  /**
   * Whether this component is store-connected (uses Zustand or React Router).
   * Store-connected components cannot be rendered independently in isolated
   * theme comparison mode — restrict them to the global theme mode.
   */
  storeConnected?: boolean;
}

/** Viewport preset for the showcase container preview. */
export interface ViewportPreset {
  /** Display label. */
  label: string;
  /** Container width in pixels. */
  width: number;
  /** Width label for the UI (px string). */
  widthLabel: string;
}

/**
 * Screenshot naming convention for future visual regression workflow.
 * Pattern: {componentId}__{scenarioId}__{theme}__{width}px[__{interactionState}]
 * Example: theme-switcher__icon-variant__professional__1440px
 * Example: theme-switcher__keyboard-navigation__gaming__768px__focused
 */
export type ScreenshotName = string;

export function buildScreenshotName(
  componentId: string,
  scenarioId: string,
  theme: string,
  width: number,
  interactionState?: string,
): ScreenshotName {
  const parts = [componentId, scenarioId, theme, `${width}px`];
  if (interactionState) parts.push(interactionState);
  return parts.join('__');
}