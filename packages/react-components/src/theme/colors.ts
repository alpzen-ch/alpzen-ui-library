import type { BrandVariants } from './types.js';

export const lightColors = (brand: BrandVariants) => ({
  colorScheme: 'light',

  colorNeutralForeground1: '#1a1a1c',
  colorNeutralForeground2: '#404044',
  colorNeutralForeground3: '#616166',
  colorNeutralForegroundDisabled: '#aeaeb2',
  colorNeutralForegroundOnBrand: '#ffffff',

  colorNeutralBackground1: '#ffffff',
  colorNeutralBackground1Hover: '#f6f6f6',
  colorNeutralBackground1Pressed: '#e9e9ea',
  colorNeutralBackground1Selected: '#efeff0',
  colorNeutralBackground2: '#f7f8f8',
  colorNeutralBackground3: '#f1f2f2',
  colorNeutralBackgroundDisabled: '#f1f1f1',

  // Surfaces above a card: closer to the light, so they are lighter in the dark theme.
  colorNeutralBackgroundControl: '#ffffff',
  colorNeutralBackgroundFloating: '#ffffff',

  // Translucent, so that they work on every surface.
  colorSubtleBackground: 'transparent',
  colorSubtleBackgroundHover: 'rgb(18 18 22 / 0.05)',
  colorSubtleBackgroundPressed: 'rgb(18 18 22 / 0.10)',

  colorNeutralStroke1: 'rgb(18 18 22 / 0.12)',
  colorNeutralStroke1Hover: 'rgb(18 18 22 / 0.22)',
  colorNeutralStroke1Pressed: 'rgb(18 18 22 / 0.28)',
  colorNeutralStroke2: 'rgb(18 18 22 / 0.07)',
  colorNeutralStrokeAccessible: '#6b6b70',
  colorNeutralStrokeControl: '#8c8c91',
  colorNeutralStrokeDisabled: 'rgb(18 18 22 / 0.08)',

  colorBrandForeground1: brand[80],
  colorBrandForeground1Hover: brand[70],
  colorBrandForeground1Pressed: brand[50],
  colorBrandForeground2: brand[60],
  colorBrandBackground: brand[80],
  colorBrandBackgroundHover: brand[70],
  colorBrandBackgroundPressed: brand[50],
  colorBrandBackgroundSubtle: brand[160],
  colorBrandBackgroundSubtleHover: brand[150],
  colorBrandBackgroundSubtlePressed: brand[140],
  colorBrandStroke1: brand[80],
  colorBrandStrokeSubtle: brand[130],

  colorSuccessForeground: '#0e6b36',
  colorSuccessBackground: '#eef8f1',
  colorSuccessStroke: '#9ed3b1',
  colorWarningForeground: '#7f4a00',
  colorWarningBackground: '#fff7e8',
  colorWarningStroke: '#efc77e',
  colorDangerForeground: '#b0242b',
  colorDangerBackground: '#fdf2f2',
  colorDangerStroke: '#ecb0b2',

  colorStrokeFocus: brand[80],

  // One light source, in front of and slightly above the screen: floating
  // surfaces catch it, and shadows fall softly downwards. Each shadow layers contact, key and ambient shadow.
  shadow2: '0 1px 2px rgb(18 18 22 / 0.02), 0 8px 28px rgb(18 18 22 / 0.05)',
  shadow4:
    '0 1px 1px rgb(18 18 22 / 0.04), 0 2px 4px -1px rgb(18 18 22 / 0.06), 0 4px 10px -2px rgb(18 18 22 / 0.06)',
  shadow8:
    '0 1px 1px rgb(18 18 22 / 0.04), 0 4px 8px -2px rgb(18 18 22 / 0.05), 0 12px 32px rgb(18 18 22 / 0.09)',
  shadow16:
    '0 1px 2px rgb(18 18 22 / 0.04), 0 8px 16px -4px rgb(18 18 22 / 0.08), 0 16px 36px -8px rgb(18 18 22 / 0.13)',
  shadow28:
    '0 1px 2px rgb(18 18 22 / 0.04), 0 12px 24px -6px rgb(18 18 22 / 0.09), 0 28px 56px -12px rgb(18 18 22 / 0.18)',
  shadow64:
    '0 2px 4px rgb(18 18 22 / 0.04), 0 24px 40px -12px rgb(18 18 22 / 0.11), 0 56px 96px -20px rgb(18 18 22 / 0.24)',
});

export const darkColors = (brand: BrandVariants): ReturnType<typeof lightColors> => ({
  colorScheme: 'dark',

  colorNeutralForeground1: '#fafafa',
  colorNeutralForeground2: '#d6d6d8',
  colorNeutralForeground3: '#a9a9ae',
  colorNeutralForegroundDisabled: '#5f5f64',
  colorNeutralForegroundOnBrand: '#ffffff',

  colorNeutralBackground1: '#1c1c1e',
  colorNeutralBackground1Hover: '#262628',
  colorNeutralBackground1Pressed: '#161617',
  colorNeutralBackground1Selected: '#2b2b2e',
  colorNeutralBackground2: '#0f1011',
  colorNeutralBackground3: '#0b0c0c',
  colorNeutralBackgroundDisabled: '#1a1a1b',

  // Surfaces above a card: closer to the light, so they are lighter in the dark theme.
  colorNeutralBackgroundControl: '#2a2a2d',
  colorNeutralBackgroundFloating: '#29292c',

  // Translucent, so that they work on every surface.
  colorSubtleBackground: 'transparent',
  colorSubtleBackgroundHover: 'rgb(255 255 255 / 0.07)',
  colorSubtleBackgroundPressed: 'rgb(255 255 255 / 0.12)',

  colorNeutralStroke1: 'rgb(255 255 255 / 0.14)',
  colorNeutralStroke1Hover: 'rgb(255 255 255 / 0.24)',
  colorNeutralStroke1Pressed: 'rgb(255 255 255 / 0.20)',
  colorNeutralStroke2: 'rgb(255 255 255 / 0.08)',
  colorNeutralStrokeAccessible: '#a9a9ae',
  colorNeutralStrokeControl: '#75757a',
  colorNeutralStrokeDisabled: 'rgb(255 255 255 / 0.08)',

  colorBrandForeground1: brand[110],
  colorBrandForeground1Hover: brand[120],
  colorBrandForeground1Pressed: brand[100],
  colorBrandForeground2: brand[130],
  colorBrandBackground: brand[70],
  colorBrandBackgroundHover: brand[80],
  colorBrandBackgroundPressed: brand[50],
  colorBrandBackgroundSubtle: brand[30],
  colorBrandBackgroundSubtleHover: brand[40],
  colorBrandBackgroundSubtlePressed: brand[50],
  colorBrandStroke1: brand[100],
  colorBrandStrokeSubtle: brand[60],

  colorSuccessForeground: '#7ed39c',
  colorSuccessBackground: '#0b2a18',
  colorSuccessStroke: '#1f6b3d',
  colorWarningForeground: '#f2c46d',
  colorWarningBackground: '#322104',
  colorWarningStroke: '#7f5a17',
  colorDangerForeground: '#f5a3a6',
  colorDangerBackground: '#3a1214',
  colorDangerStroke: '#8b3034',

  colorStrokeFocus: brand[110],

  // One light source, in front of and slightly above the screen: floating
  // surfaces catch it, and shadows fall softly downwards. Each shadow layers contact, key and ambient shadow.
  // Cards stand out by their lighter surface instead.
  shadow2: '0 0 0 transparent',
  shadow4:
    '0 1px 1px rgb(0 0 0 / 0.18), 0 2px 4px -1px rgb(0 0 0 / 0.27), 0 4px 10px -2px rgb(0 0 0 / 0.27)',
  shadow8:
    '0 1px 1px rgb(0 0 0 / 0.18), 0 4px 8px -2px rgb(0 0 0 / 0.32), 0 8px 20px -4px rgb(0 0 0 / 0.40)',
  shadow16:
    'inset 0 1px 0 rgb(255 255 255 / 0.05), 0 1px 2px rgb(0 0 0 / 0.18), 0 8px 16px -4px rgb(0 0 0 / 0.36), 0 16px 36px -8px rgb(0 0 0 / 0.58)',
  shadow28:
    'inset 0 1px 0 rgb(255 255 255 / 0.05), 0 1px 2px rgb(0 0 0 / 0.18), 0 12px 24px -6px rgb(0 0 0 / 0.40), 0 28px 56px -12px rgb(0 0 0 / 0.80)',
  shadow64:
    'inset 0 1px 0 rgb(255 255 255 / 0.05), 0 2px 4px rgb(0 0 0 / 0.18), 0 24px 40px -12px rgb(0 0 0 / 0.49), 0 56px 96px -20px rgb(0 0 0 / 0.80)',
});
