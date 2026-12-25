import { cssVariable } from './cssVariable.js';

// One light source for everything, in front of and slightly above the screen. The themes only
// set its color, strength and direction (`light…` tokens). The geometry below is shared.

const shadowColor = (opacity: number) =>
  `rgb(${cssVariable('lightShadowColor')} / calc(${cssVariable('lightShadowStrength')} * ${opacity}))`;

const layer = (distance: number, blur: number, spread: number, opacity: number) =>
  [
    `calc(${cssVariable('lightOffsetX')} * ${distance}px)`,
    `calc(${cssVariable('lightOffsetY')} * ${distance}px)`,
    `${blur}px`,
    `${spread}px`,
    shadowColor(opacity),
  ].join(' ');

/** Upper edge that catches the light. */
const highlight = `inset 0 1px 0 rgb(255 255 255 / ${cssVariable('lightHighlightStrength')})`;

/** Each shadow layers contact, key and ambient shadow. */
export const shadowTokens = {
  shadow2: [highlight, layer(1, 2, 0, 0.04), layer(8, 28, 0, 0.06)].join(', '),
  shadow4: [layer(1, 1, 0, 0.06), layer(2, 4, -1, 0.09), layer(4, 10, -2, 0.07)].join(', '),
  shadow8: [highlight, layer(1, 2, 0, 0.05), layer(4, 8, -2, 0.07), layer(12, 32, 0, 0.1)].join(
    ', ',
  ),
  shadow16: [highlight, layer(1, 2, 0, 0.06), layer(8, 16, -4, 0.1), layer(16, 36, -8, 0.16)].join(
    ', ',
  ),
  shadow28: [
    highlight,
    layer(1, 2, 0, 0.06),
    layer(12, 24, -6, 0.11),
    layer(28, 56, -12, 0.21),
  ].join(', '),
  shadow64: [
    highlight,
    layer(2, 4, 0, 0.06),
    layer(24, 40, -12, 0.13),
    layer(56, 96, -20, 0.27),
  ].join(', '),
};

/** What a shadow means. Components use these, never the numbered shadows. */
export const elevationTokens = {
  /** Below the surface around it: tracks and nested areas. */
  elevationSunken: `inset ${layer(1, 2, 0, 0.05)}`,
  elevationFlat: '0 0 0 transparent',
  elevationCard: cssVariable('shadow2'),
  /** Small parts that move on a control: selected segment, thumb of a switch. */
  elevationControl: cssVariable('shadow4'),
  /** A card that is hovered or open. */
  elevationRaised: cssVariable('shadow8'),
  elevationDropdown: cssVariable('shadow16'),
  elevationPopover: cssVariable('shadow28'),
  elevationDialog: cssVariable('shadow64'),
};
