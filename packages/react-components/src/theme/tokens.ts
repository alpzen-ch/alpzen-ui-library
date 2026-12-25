import { alpzenLightTheme } from './createTheme.js';
import { cssVariable, cssVariableName } from './cssVariable.js';
import type { PartialTheme, Theme } from './types.js';

const createTokens = () =>
  Object.fromEntries(
    Object.keys(alpzenLightTheme).map((token) => [token, cssVariable(token)]),
  ) as Record<keyof Theme, string>;

/** References to the theme's CSS variables, for use in `makeStyles`. */
export const tokens = /* @__PURE__ */ createTokens();

/** Converts a theme to the CSS variables that `tokens` refers to. */
export const themeToCSSVariables = (theme: PartialTheme): Record<string, string> =>
  Object.fromEntries(
    Object.entries(theme).map(([token, value]) => [cssVariableName(token), value]),
  );
