'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { tokens, typography } from '../../theme/index.js';

export const dividerClassNames = { root: 'alp-Divider' };

export interface DividerProps extends ComponentPropsWithoutRef<'div'> {
  /** Between things next to each other. The parent needs a height or `display: flex`. @default false */
  vertical?: boolean;
  /** Place of the text, if there is one. @default 'center' */
  alignContent?: 'start' | 'center' | 'end';
}

const line = {
  content: '""',
  flexGrow: 1,
  flexShrink: 1,
  flexBasis: '0',
  borderTopWidth: tokens.strokeWidthThin,
  borderTopStyle: 'solid',
  borderTopColor: tokens.colorNeutralStroke1,
} as const;

const verticalLine = {
  borderTopStyle: 'none',
  borderInlineStartWidth: tokens.strokeWidthThin,
  borderInlineStartStyle: 'solid',
  borderInlineStartColor: tokens.colorNeutralStroke1,
} as const;

const short = { flexGrow: 0, flexBasis: tokens.spacingM };

const useStyles = makeStyles({
  root: {
    ...typography.caption,
    display: 'flex',
    alignItems: 'center',
    boxSizing: 'border-box',
    color: tokens.colorNeutralForeground3,
    fontFamily: tokens.fontFamilyBase,
    '::before': line,
    '::after': line,
  },
  withText: { gap: tokens.spacingM },
  vertical: {
    flexDirection: 'column',
    alignSelf: 'stretch',
    width: 'fit-content',
    minHeight: '100%',
    '::before': verticalLine,
    '::after': verticalLine,
  },
  start: { '::before': short },
  center: {},
  end: { '::after': short },
});

/** Thin line between groups, optionally with a text such as "or". Prefer spacing where it is enough. */
export const Divider = forwardRef<HTMLDivElement, DividerProps>(function Divider(
  { vertical = false, alignContent = 'center', className, children, ...rest },
  ref,
) {
  const styles = useStyles();
  const hasText = children !== undefined && children !== null && children !== false;
  return (
    <div
      role="separator"
      aria-orientation={vertical ? 'vertical' : 'horizontal'}
      {...rest}
      ref={ref}
      className={mergeClasses(
        dividerClassNames.root,
        styles.root,
        hasText && styles.withText,
        vertical && styles.vertical,
        hasText && styles[alignContent],
        className,
      )}
    >
      {children}
    </div>
  );
});
