import type { darkColors, lightColors } from './colors.js';
import type { globalTokens } from './global.js';

/** Brand color ramp, from darkest (10) to lightest (160). */
export type BrandVariants = Record<
  10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 | 110 | 120 | 130 | 140 | 150 | 160,
  string
>;

export type ColorTokens = Record<
  keyof ReturnType<typeof lightColors> & keyof ReturnType<typeof darkColors>,
  string
>;

export type GlobalTokens = Record<keyof typeof globalTokens, string>;

/** A theme is a flat map from token name to CSS value. */
export type Theme = ColorTokens & GlobalTokens;
export type PartialTheme = Partial<Theme>;
