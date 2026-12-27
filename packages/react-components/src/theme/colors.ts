import type { BrandVariants } from './types.js';

export const lightColors = (brand: BrandVariants) => ({
  colorScheme: 'light',

  colorNeutralForeground1: '#1c222c',
  colorNeutralForeground2: '#3b4352',
  colorNeutralForeground3: '#5a6373',
  colorNeutralForegroundDisabled: '#a8afbb',
  colorNeutralForegroundOnBrand: '#ffffff',

  colorNeutralBackground1: '#ffffff',
  colorNeutralBackground1Hover: '#f5f7fa',
  colorNeutralBackground1Pressed: '#e7ebf1',
  colorNeutralBackground1Selected: '#edf1f6',
  colorNeutralBackground2: '#f4f7fa',
  colorNeutralBackground3: '#edf1f6',
  colorNeutralBackgroundDisabled: '#eff2f6',

  // Surfaces above a card: closer to the light, so they are lighter in the dark theme.
  colorNeutralBackgroundControl: '#ffffff',
  colorNeutralBackgroundFloating: '#ffffff',
  /** Area inside a card. Translucent, so that it also works when nested again. */
  colorNeutralBackgroundNested: 'rgb(31 52 92 / 0.055)',
  /** Placeholder of content that is loading. */
  colorNeutralBackgroundSkeleton: 'rgb(31 52 92 / 0.1)',
  /** Track of a switch. */
  colorNeutralTrack: '#838c9b',
  colorNeutralTrackHover: '#747d8c',
  colorNeutralTrackPressed: '#636d7d',

  // Translucent, so that they work on every surface.
  colorSubtleBackground: 'transparent',
  colorSubtleBackgroundHover: 'rgb(31 52 92 / 0.06)',
  colorSubtleBackgroundPressed: 'rgb(31 52 92 / 0.11)',

  colorNeutralStroke1: 'rgb(31 52 92 / 0.15)',
  colorNeutralStroke1Hover: 'rgb(31 52 92 / 0.25)',
  colorNeutralStroke1Pressed: 'rgb(31 52 92 / 0.32)',
  colorNeutralStroke2: 'rgb(31 52 92 / 0.09)',
  colorNeutralStrokeAccessible: '#636d7d',
  colorNeutralStrokeControl: '#838c9b',
  colorNeutralStrokeDisabled: 'rgb(31 52 92 / 0.09)',

  // Darker than the fill of a button, because it also has to be readable on tinted surfaces.
  colorBrandForeground1: brand[70],
  colorBrandForeground1Hover: brand[60],
  colorBrandForeground1Pressed: brand[50],
  colorBrandForeground2: brand[60],
  colorBrandBackground: brand[80],
  colorBrandBackgroundHover: brand[70],
  colorBrandBackgroundPressed: brand[50],
  colorBrandBackgroundSubtle: brand[160],
  colorBrandBackgroundSubtleHover: brand[150],
  colorBrandBackgroundSubtlePressed: brand[140],
  colorBrandStroke1: brand[90],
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

  /** Behind a dialog. */
  colorBackdrop: 'rgb(18 26 42 / 0.4)',

  /** Faint light on menus and dialogs. Not for cards and buttons. */
  gradientFloating: 'linear-gradient(180deg, rgb(31 52 92 / 0) 0%, rgb(31 52 92 / 0.02) 100%)',

  lightShadowColor: '31 52 92',
  lightShadowStrength: '1',
  /** Opacity of the lit upper edge of a surface. */
  lightHighlightStrength: '0',
});

export const darkColors = (brand: BrandVariants): ReturnType<typeof lightColors> => ({
  colorScheme: 'dark',

  colorNeutralForeground1: '#f5f7fa',
  colorNeutralForeground2: '#cfd5df',
  colorNeutralForeground3: '#a1a9b7',
  colorNeutralForegroundDisabled: '#5b6371',
  colorNeutralForegroundOnBrand: '#ffffff',

  colorNeutralBackground1: '#1a1d23',
  colorNeutralBackground1Hover: '#23272f',
  colorNeutralBackground1Pressed: '#15171c',
  colorNeutralBackground1Selected: '#292e37',
  colorNeutralBackground2: '#101216',
  colorNeutralBackground3: '#0b0d10',
  colorNeutralBackgroundDisabled: '#1f2229',

  // Surfaces above a card: closer to the light, so they are lighter in the dark theme.
  colorNeutralBackgroundControl: '#363c47',
  colorNeutralBackgroundFloating: '#242831',
  /** Area inside a card. Translucent, so that it also works when nested again. */
  colorNeutralBackgroundNested: 'rgb(0 0 0 / 0.24)',
  /** Placeholder of content that is loading. */
  colorNeutralBackgroundSkeleton: 'rgb(255 255 255 / 0.1)',
  /** Track of a switch. */
  colorNeutralTrack: '#737b8a',
  colorNeutralTrackHover: '#818998',
  colorNeutralTrackPressed: '#8f97a5',

  // Translucent, so that they work on every surface.
  colorSubtleBackground: 'transparent',
  colorSubtleBackgroundHover: 'rgb(255 255 255 / 0.07)',
  colorSubtleBackgroundPressed: 'rgb(255 255 255 / 0.12)',

  colorNeutralStroke1: 'rgb(255 255 255 / 0.14)',
  colorNeutralStroke1Hover: 'rgb(255 255 255 / 0.24)',
  colorNeutralStroke1Pressed: 'rgb(255 255 255 / 0.20)',
  colorNeutralStroke2: 'rgb(255 255 255 / 0.08)',
  colorNeutralStrokeAccessible: '#a1a9b7',
  colorNeutralStrokeControl: '#737b8a',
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

  /** Behind a dialog. */
  colorBackdrop: 'rgb(0 0 0 / 0.6)',

  /** Faint light on menus and dialogs. Not for cards and buttons. */
  gradientFloating:
    'linear-gradient(180deg, rgb(255 255 255 / 0.03) 0%, rgb(255 255 255 / 0) 100%)',

  lightShadowColor: '0 0 0',
  lightShadowStrength: '4',
  /** Opacity of the lit upper edge of a surface. */
  lightHighlightStrength: '0.045',
});
