'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { forwardRef, useId } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { tokens, typography } from '../../theme/index.js';

export const menuGroupClassNames = { root: 'alp-MenuGroup', header: 'alp-MenuGroup__header' };
export const menuDividerClassNames = { root: 'alp-MenuDivider' };

export interface MenuGroupProps extends ComponentPropsWithoutRef<'div'> {
  /** Title of the group. */
  header: ReactNode;
}
export type MenuDividerProps = ComponentPropsWithoutRef<'div'>;

const useStyles = makeStyles({
  header: {
    ...typography.captionStrong,
    paddingBlock: tokens.spacingSNudge,
    paddingInline: tokens.controlPaddingSmall,
    color: tokens.colorNeutralForeground3,
  },
  divider: {
    marginBlock: tokens.spacingXS,
    // Reaches the edges of the menu.
    marginInline: `calc(-1 * ${tokens.spacingXS})`,
    borderTopWidth: tokens.strokeWidthThin,
    borderTopStyle: 'solid',
    borderTopColor: tokens.colorNeutralStroke2,
  },
});

/** Items that belong together, with a title. */
export const MenuGroup = forwardRef<HTMLDivElement, MenuGroupProps>(function MenuGroup(
  { header, className, children, ...rest },
  ref,
) {
  const styles = useStyles();
  const id = useId();
  return (
    <div
      role="group"
      aria-labelledby={id}
      {...rest}
      ref={ref}
      className={mergeClasses(menuGroupClassNames.root, className)}
    >
      <div
        id={id}
        role="presentation"
        className={mergeClasses(menuGroupClassNames.header, styles.header)}
      >
        {header}
      </div>
      {children}
    </div>
  );
});

/** Line between two groups of items. */
export const MenuDivider = forwardRef<HTMLDivElement, MenuDividerProps>(function MenuDivider(
  { className, ...rest },
  ref,
) {
  return (
    <div
      role="separator"
      {...rest}
      ref={ref}
      className={mergeClasses(menuDividerClassNames.root, useStyles().divider, className)}
    />
  );
});
