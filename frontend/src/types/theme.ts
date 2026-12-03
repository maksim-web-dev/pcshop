export type ThemeName = 'professional' | 'premium' | 'gaming';

export const THEME_NAMES: ThemeName[] = ['professional', 'premium', 'gaming'];

export function isThemeName(value: unknown): value is ThemeName {
  return typeof value === 'string' && THEME_NAMES.includes(value as ThemeName);
}
