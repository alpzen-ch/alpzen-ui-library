import { describe, expect, it } from 'vitest';
import {
  alpzenDarkTheme,
  alpzenLightTheme,
  densityTokens,
  themeToCSSVariables,
  tokens,
} from './index.js';
import type { Theme } from './index.js';

type Rgb = [number, number, number];

const parse = (color: string): { rgb: Rgb; alpha: number } => {
  if (color.startsWith('#')) {
    const rgb = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)) as Rgb;
    return { rgb, alpha: 1 };
  }
  const [r, g, b, alpha] = color.match(/[\d.]+/g)!.map(Number) as [...Rgb, number];
  return { rgb: [r, g, b], alpha };
};

/** Mixes a translucent color with the surface below. */
const flatten = (color: string, surface: string): string => {
  const { rgb, alpha } = parse(color);
  const below = parse(surface).rgb;
  const mixed = rgb.map((c, i) => Math.round(c * alpha + below[i]! * (1 - alpha)));
  return `#${mixed.map((c) => c.toString(16).padStart(2, '0')).join('')}`;
};

const luminance = (color: string) => {
  const [r, g, b] = parse(color)
    .rgb.map((c) => c / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)) as Rgb;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

const textPairs: [keyof Theme, keyof Theme][] = [
  ['colorNeutralForeground1', 'colorNeutralBackground1'],
  ['colorNeutralForeground1', 'colorNeutralBackground1Hover'],
  ['colorNeutralForeground1', 'colorNeutralBackground1Pressed'],
  ['colorNeutralForeground1', 'colorNeutralBackgroundControl'],
  ['colorNeutralForeground1', 'colorBrandBackgroundSubtle'],
  ['colorNeutralForeground1', 'colorBrandBackgroundSubtleHover'],
  ['colorNeutralForeground1', 'colorBrandBackgroundSubtlePressed'],
  ['colorNeutralForeground1', 'colorNeutralBackgroundFloating'],
  ['colorNeutralForeground3', 'colorNeutralBackgroundFloating'],
  ['colorNeutralForeground3', 'colorSubtleBackgroundHover'],
  ['colorNeutralForeground1', 'colorSubtleBackgroundPressed'],
  ['colorNeutralForeground2', 'colorSubtleBackgroundHover'],
  ['colorNeutralForeground2', 'colorSubtleBackgroundPressed'],
  ['colorNeutralForeground3', 'colorNeutralBackground1'],
  ['colorNeutralForeground3', 'colorNeutralBackground3'],
  ['colorNeutralForeground3', 'colorNeutralBackgroundNested'],
  ['colorNeutralForegroundOnBrand', 'colorBrandBackground'],
  ['colorNeutralForegroundOnBrand', 'colorBrandBackgroundHover'],
  ['colorNeutralForegroundOnBrand', 'colorBrandBackgroundPressed'],
  ['colorBrandForeground1', 'colorNeutralBackground1'],
  // Links also stand on the page and in a message bar.
  ['colorBrandForeground1', 'colorNeutralBackground2'],
  ['colorBrandForeground1', 'colorNeutralBackground3'],
  ['colorBrandForeground1', 'colorBrandBackgroundSubtle'],
  ['colorBrandForeground1', 'colorSuccessBackground'],
  ['colorBrandForeground1', 'colorWarningBackground'],
  ['colorBrandForeground1', 'colorDangerBackground'],
  ['colorBrandForeground1Hover', 'colorNeutralBackground1'],
  ['colorBrandForeground1Pressed', 'colorNeutralBackground1'],
  ['colorBrandForeground2', 'colorBrandBackgroundSubtle'],
  ['colorBrandForeground2', 'colorNeutralBackground1'],
  ['colorNeutralForeground2', 'colorNeutralBackground1Selected'],
  ['colorNeutralForeground3', 'colorNeutralBackground1Hover'],
  ['colorSuccessForeground', 'colorNeutralBackground1'],
  ['colorWarningForeground', 'colorNeutralBackground1'],
  ['colorDangerForeground', 'colorNeutralBackground1'],
  ['colorSuccessForeground', 'colorSuccessBackground'],
  ['colorWarningForeground', 'colorWarningBackground'],
  ['colorDangerForeground', 'colorDangerBackground'],
];

describe.each([
  ['light', alpzenLightTheme],
  ['dark', alpzenDarkTheme],
])('%s theme', (_name, theme) => {
  it.each(textPairs)('%s on %s meets WCAG AA for text', (foreground, background) => {
    for (const surface of [theme.colorNeutralBackground1, theme.colorNeutralBackground3]) {
      expect(
        contrast(theme[foreground], flatten(theme[background], surface)),
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('has an accessible stroke with 3:1 contrast', () => {
    expect(
      contrast(theme.colorNeutralStrokeAccessible, theme.colorNeutralBackground1),
    ).toBeGreaterThanOrEqual(3);
  });

  it('has control outlines with 3:1 contrast', () => {
    expect(
      contrast(theme.colorNeutralStrokeControl, theme.colorNeutralBackground1),
    ).toBeGreaterThanOrEqual(3);
  });

  it('has checked controls with 3:1 contrast', () => {
    expect(
      contrast(theme.colorBrandBackground, theme.colorNeutralBackground1),
    ).toBeGreaterThanOrEqual(3);
  });

  it('has a focus ring with 3:1 contrast', () => {
    expect(contrast(theme.colorStrokeFocus, theme.colorNeutralBackground1)).toBeGreaterThanOrEqual(
      3,
    );
  });

  it('defines every token', () => {
    expect(Object.keys(theme).sort()).toEqual(Object.keys(tokens).sort());
  });
});

it('keeps everything clickable at least 24px high in every density', () => {
  for (const density of Object.values(densityTokens)) {
    for (const [name, value] of Object.entries(density)) {
      if (/Height/.test(name)) {
        expect(parseInt(value), name).toBeGreaterThanOrEqual(24);
      }
    }
  }
});

it('makes surfaces lighter the higher they are in the dark theme', () => {
  const surfaces = [
    alpzenDarkTheme.colorNeutralBackground3,
    alpzenDarkTheme.colorNeutralBackground2,
    alpzenDarkTheme.colorNeutralBackground1,
    alpzenDarkTheme.colorNeutralBackgroundFloating,
  ].map(luminance);
  expect(surfaces).toEqual([...surfaces].sort((a, b) => a - b));
});

it('maps tokens to the CSS variables of the theme', () => {
  const variables = themeToCSSVariables({ colorBrandBackground: 'red' });
  expect(variables).toEqual({ '--alp-colorBrandBackground': 'red' });
  expect(tokens.colorBrandBackground).toBe('var(--alp-colorBrandBackground)');
});
