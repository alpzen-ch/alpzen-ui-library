import { alpzenLightTheme } from './createTheme.js';
import type { PartialTheme, Theme } from './types.js';

/** The prefix avoids collisions with other libraries, for example Fluent UI. */
const cssVariableName = (token: string) => `--alp-${token}`;

const createTokens = () =>
  Object.fromEntries(
    Object.keys(alpzenLightTheme).map((token) => [token, `var(${cssVariableName(token)})`]),
  ) as Record<keyof Theme, string>;

/** References to the theme's CSS variables, for use in `makeStyles`. */
export const tokens = /* @__PURE__ */ createTokens();

/** Converts a theme to the CSS variables that `tokens` refers to. */
export const themeToCSSVariables = (theme: PartialTheme): Record<string, string> =>
  Object.fromEntries(
    Object.entries(theme).map(([token, value]) => [cssVariableName(token), value]),
  );
