import { alpzenBrand } from './brand.js';
import { darkColors, lightColors } from './colors.js';
import { globalTokens } from './global.js';
import type { BrandVariants, Theme } from './types.js';

export const createLightTheme = (brand: BrandVariants): Theme => ({
  ...globalTokens,
  ...lightColors(brand),
});

export const createDarkTheme = (brand: BrandVariants): Theme => ({
  ...globalTokens,
  ...darkColors(brand),
});

export const alpzenLightTheme: Theme = /* @__PURE__ */ createLightTheme(alpzenBrand);
export const alpzenDarkTheme: Theme = /* @__PURE__ */ createDarkTheme(alpzenBrand);
