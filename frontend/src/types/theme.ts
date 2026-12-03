export type ThemeName = 'professional' | 'premium' | 'gaming';

export const THEME_NAMES: ThemeName[] = ['professional', 'premium', 'gaming'];

export const THEME_DEFAULT: ThemeName = 'professional';

/** Storage key shared between bootstrap script and runtime store. */
export const THEME_STORAGE_KEY = 'pcshop-theme';

export function isThemeName(value: unknown): value is ThemeName {
  return typeof value === 'string' && THEME_NAMES.includes(value as ThemeName);
}
