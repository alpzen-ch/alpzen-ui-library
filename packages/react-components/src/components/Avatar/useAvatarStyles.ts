'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import type { AvatarState } from './Avatar.types.js';

export const avatarClassNames = {
  root: 'alp-Avatar',
  initials: 'alp-Avatar__initials',
  image: 'alp-Avatar__image',
};

const useStyles = makeStyles({
  root: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    boxSizing: 'border-box',
    aspectRatio: '1',
    overflow: 'hidden',
    verticalAlign: 'middle',
    userSelect: 'none',
    fontFamily: tokens.fontFamilyBase,
    fontWeight: tokens.fontWeightMedium,
    lineHeight: '1',
    // Visible in high contrast mode, where the fill is removed.
    outlineWidth: tokens.strokeWidthThin,
    outlineStyle: 'solid',
    outlineColor: 'transparent',
    outlineOffset: '-1px',
  },
  small: { width: '24px', fontSize: tokens.fontSizeBase200 },
  medium: { width: '32px', fontSize: tokens.fontSizeBase200 },
  large: { width: '40px', fontSize: tokens.fontSizeBase300 },
  'extra-large': { width: '56px', fontSize: tokens.fontSizeBase500 },
  circular: { borderRadius: tokens.borderRadiusCircular },
  rounded: { borderRadius: tokens.borderRadiusMedium, cornerShape: tokens.cornerShapeSmooth },
  neutral: {
    color: tokens.colorNeutralForeground2,
    backgroundColor: tokens.colorNeutralBackground1Selected,
  },
  brand: {
    color: tokens.colorBrandForeground2,
    backgroundColor: tokens.colorBrandBackgroundSubtle,
  },
  initials: { display: 'inline-flex' },
  image: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useAvatarStyles = (state: AvatarState): AvatarState => {
  const styles = useStyles();
  const { size, shape, color, root, initials, image } = state;
  return {
    ...state,
    root: {
      ...root,
      className: mergeClasses(
        avatarClassNames.root,
        styles.root,
        styles[size],
        styles[shape],
        styles[color],
        root.className,
      ),
    },
    initials: initials && {
      ...initials,
      className: mergeClasses(avatarClassNames.initials, styles.initials, initials.className),
    },
    image: image && {
      ...image,
      className: mergeClasses(avatarClassNames.image, styles.image, image.className),
    },
  };
};
