'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { tokens, typography } from '../../theme/index.js';
import { renderSlot, slot } from '../../utilities/index.js';
import type { Slot } from '../../utilities/index.js';
import { Link } from '../Link/index.js';

export const breadcrumbClassNames = { root: 'alp-Breadcrumb', list: 'alp-Breadcrumb__list' };
export const breadcrumbItemClassNames = {
  root: 'alp-BreadcrumbItem',
  link: 'alp-BreadcrumbItem__link',
  separator: 'alp-BreadcrumbItem__separator',
};

export type BreadcrumbProps = ComponentPropsWithoutRef<'nav'>;

export interface BreadcrumbItemProps extends ComponentPropsWithoutRef<'li'> {
  /** Address of the level. */
  href?: string;
  /** The page that is open, which is the last item. It is not a link. @default false */
  current?: boolean;
  /**
   * More props for the link, such as `onClick`. A function as `children` renders the link of a
   * router: `link={{ children: (_, props) => <RouterLink {...props} to="/" /> }}`.
   */
  link?: Slot<typeof Link>;
}

const useStyles = makeStyles({
  list: {
    ...typography.body,
    display: 'flex',
    flexWrap: 'wrap',
    margin: 0,
    padding: 0,
    listStyleType: 'none',
    fontFamily: tokens.fontFamilyBase,
    color: tokens.colorNeutralForeground3,
  },
  item: {
    display: 'inline-flex',
    alignItems: 'center',
    minWidth: 0,
    minHeight: tokens.controlHeightSmall,
    ':last-child > .alp-BreadcrumbItem__separator': { display: 'none' },
  },
  current: { color: tokens.colorNeutralForeground1, fontWeight: tokens.fontWeightMedium },
  separator: { marginInline: tokens.spacingS, userSelect: 'none' },
});

/** Path to the open page. Contains a `BreadcrumbItem` for every level. */
export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(function Breadcrumb(
  { className, children, ...rest },
  ref,
) {
  return (
    <nav
      aria-label={rest['aria-labelledby'] ? undefined : 'Breadcrumb'}
      {...rest}
      ref={ref}
      className={mergeClasses(breadcrumbClassNames.root, className)}
    >
      <ol className={mergeClasses(breadcrumbClassNames.list, useStyles().list)}>{children}</ol>
    </nav>
  );
});

/** One level of the path. */
export const BreadcrumbItem = forwardRef<HTMLLIElement, BreadcrumbItemProps>(
  function BreadcrumbItem({ href, current = false, link, className, children, ...rest }, ref) {
    const styles = useStyles();
    const resolvedLink = slot.always(link, {
      elementType: Link,
      defaultProps: { href, appearance: 'subtle', underline: 'hover', children },
    });
    return (
      <li
        {...rest}
        ref={ref}
        className={mergeClasses(breadcrumbItemClassNames.root, styles.item, className)}
      >
        {current ? (
          <span aria-current="page" className={styles.current}>
            {children}
          </span>
        ) : (
          renderSlot({
            ...resolvedLink,
            className: mergeClasses(breadcrumbItemClassNames.link, resolvedLink.className),
          })
        )}
        <span
          aria-hidden
          className={mergeClasses(breadcrumbItemClassNames.separator, styles.separator)}
        >
          /
        </span>
      </li>
    );
  },
);
