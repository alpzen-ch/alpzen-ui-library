'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef, Ref } from 'react';
import { tokens } from '../../theme/index.js';
import {
  createFocusOutlineStyle,
  createHoverStyle,
  createTransitionStyle,
} from '../../utilities/index.js';

export const linkClassNames = { root: 'alp-Link' };

export interface LinkOwnProps {
  /** `subtle` has the color of secondary text. @default 'default' */
  appearance?: 'default' | 'subtle';
  /**
   * Use `hover` only where it is clear that everything is a link, such as in a navigation. In a
   * text, color alone does not show a link to everyone. @default 'always'
   */
  underline?: 'always' | 'hover';
}

export type LinkProps = LinkOwnProps &
  // `href?: never` reports buttons that should be links.
  (
    | ({ as?: 'a' } & ComponentPropsWithoutRef<'a'>)
    | ({ as: 'button'; href?: never } & ComponentPropsWithoutRef<'button'>)
  );

export type LinkElement = HTMLAnchorElement | HTMLButtonElement;

const useStyles = makeStyles({
  root: {
    ...createTransitionStyle('color, text-decoration-color'),
    borderRadius: tokens.borderRadiusXSmall,
    cursor: 'pointer',
    textUnderlineOffset: '0.2em',
    textDecorationThickness: tokens.strokeWidthThin,
  },
  focus: createFocusOutlineStyle(),
  // Looks like the text around it.
  button: {
    display: 'inline',
    margin: 0,
    padding: 0,
    fontFamily: 'inherit',
    fontSize: 'inherit',
    fontWeight: 'inherit',
    lineHeight: 'inherit',
    letterSpacing: 'inherit',
    textAlign: 'inherit',
    userSelect: 'text',
    backgroundColor: 'transparent',
    borderTopStyle: 'none',
    borderRightStyle: 'none',
    borderBottomStyle: 'none',
    borderLeftStyle: 'none',
  },
  default: {
    color: tokens.colorBrandForeground1,
    ...createHoverStyle({ color: tokens.colorBrandForeground1Hover }),
    ':active': { color: tokens.colorBrandForeground1Pressed },
  },
  subtle: {
    color: tokens.colorNeutralForeground2,
    ...createHoverStyle({ color: tokens.colorNeutralForeground1 }),
    ':active': { color: tokens.colorNeutralForeground1 },
  },
  always: { textDecorationLine: 'underline' },
  hover: {
    textDecorationLine: 'none',
    '@media (hover: hover)': { ':hover': { textDecorationLine: 'underline' } },
  },
});

/** Leads to another page. With `as="button"`, an action that looks like a link. */
export const Link = forwardRef<LinkElement, LinkProps>(function Link(
  { as = 'a', appearance = 'default', underline = 'always', className, ...rest },
  ref,
) {
  const styles = useStyles();
  const props = {
    ...rest,
    className: mergeClasses(
      linkClassNames.root,
      styles.root,
      styles.focus,
      as === 'button' && styles.button,
      styles[appearance],
      styles[underline],
      className,
    ),
  };
  return as === 'button' ? (
    <button
      type="button"
      {...(props as ComponentPropsWithoutRef<'button'>)}
      ref={ref as Ref<HTMLButtonElement>}
    />
  ) : (
    <a {...(props as ComponentPropsWithoutRef<'a'>)} ref={ref as Ref<HTMLAnchorElement>} />
  );
});
