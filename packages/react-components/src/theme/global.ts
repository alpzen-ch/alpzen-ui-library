import { densityTokens } from './density.js';
import { elevationTokens, shadowTokens } from './lighting.js';

/** Tokens that do not depend on the color scheme. */
export const globalTokens = {
  fontFamilyBase:
    "'Inter Variable', InterVariable, Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  fontFamilyMonospace: "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Courier New', monospace",

  fontSizeBase200: '12px',
  fontSizeBase300: '14px',
  fontSizeBase400: '16px',
  fontSizeBase500: '20px',
  fontSizeBase600: '24px',
  fontSizeHero700: '28px',
  fontSizeHero800: '32px',
  fontSizeHero900: '40px',

  lineHeightBase200: '16px',
  lineHeightBase300: '20px',
  lineHeightBase400: '22px',
  lineHeightBase500: '28px',
  lineHeightBase600: '32px',
  lineHeightHero700: '36px',
  lineHeightHero800: '40px',
  lineHeightHero900: '52px',

  fontWeightRegular: '400',
  fontWeightMedium: '500',
  fontWeightSemibold: '600',
  fontWeightBold: '700',

  letterSpacingTight: '-0.01em',
  letterSpacingTighter: '-0.02em',

  /** All icons share one line weight, whatever their size. */
  iconStrokeWidth: '1.5px',
  iconSizeSmall: '16px',
  iconSizeMedium: '20px',
  iconSizeLarge: '24px',

  spacingNone: '0',
  spacingXXS: '2px',
  spacingXS: '4px',
  spacingSNudge: '6px',
  spacingS: '8px',
  spacingMNudge: '10px',
  spacingM: '12px',
  spacingL: '16px',
  spacingXL: '20px',
  spacingXXL: '24px',
  spacingXXXL: '32px',

  borderRadiusNone: '0',
  borderRadiusXSmall: '4px',
  borderRadiusSmall: '6px',
  borderRadiusMedium: '8px',
  borderRadiusLarge: '12px',
  borderRadiusXLarge: '20px',
  borderRadiusCircular: '9999px',
  /** Continuous curvature between edge and corner. Browsers without support draw circular arcs. */
  cornerShapeSmooth: 'superellipse(1.4)',

  strokeWidthThin: '1px',
  strokeWidthThick: '2px',
  strokeWidthThicker: '3px',

  durationUltraFast: '50ms',
  durationFaster: '100ms',
  durationFast: '150ms',
  durationNormal: '200ms',
  durationSlow: '300ms',
  curveEasyEase: 'cubic-bezier(0.33, 0, 0.67, 1)',
  curveDecelerate: 'cubic-bezier(0, 0, 0, 1)',
  curveAccelerate: 'cubic-bezier(1, 0, 1, 1)',

  /** Direction of the light. A positive value moves shadows down, or to the right. */
  lightOffsetX: '0',
  lightOffsetY: '1',

  ...densityTokens.comfortable,
  ...shadowTokens,
  ...elevationTokens,
};
