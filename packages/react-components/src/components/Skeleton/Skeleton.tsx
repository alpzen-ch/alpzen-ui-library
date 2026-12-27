'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef, CSSProperties } from 'react';
import { tokens } from '../../theme/index.js';

export const skeletonClassNames = { root: 'alp-Skeleton' };
export const skeletonItemClassNames = { root: 'alp-SkeletonItem' };

export type SkeletonProps = ComponentPropsWithoutRef<'div'>;

export interface SkeletonItemProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /**
   * `text` is as high as one line of the text around it, so nothing moves when the text arrives.
   * @default 'text'
   */
  shape?: 'text' | 'rectangle' | 'circle';
  /** A number is in pixels. @default '100%', or 32 for a circle */
  width?: CSSProperties['width'];
  /** For `rectangle`. A circle is as high as it is wide. */
  height?: CSSProperties['height'];
}

const useStyles = makeStyles({
  item: {
    boxSizing: 'border-box',
    maxWidth: '100%',
    animationName: { '50%': { opacity: 0.45 } },
    animationDuration: '1.8s',
    animationTimingFunction: tokens.curveEasyEase,
    animationIterationCount: 'infinite',
    '@media (prefers-reduced-motion: reduce)': { animationName: 'none' },
  },
  fill: {
    backgroundColor: tokens.colorNeutralBackgroundSkeleton,
    '@media (forced-colors: active)': { backgroundColor: 'GrayText' },
  },
  text: {
    display: 'flex',
    alignItems: 'center',
    height: '1lh',
    '::before': {
      content: '""',
      width: '100%',
      height: '60%',
      borderRadius: tokens.borderRadiusXSmall,
      backgroundColor: tokens.colorNeutralBackgroundSkeleton,
      '@media (forced-colors: active)': { backgroundColor: 'GrayText' },
    },
  },
  rectangle: { borderRadius: tokens.borderRadiusMedium, cornerShape: tokens.cornerShapeSmooth },
  circle: { flexShrink: 0, aspectRatio: '1', borderRadius: tokens.borderRadiusCircular },
});

/**
 * Tells screen readers that the content inside is loading. Contains a `SkeletonItem` for each part
 * that will appear, in your own layout.
 */
export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(function Skeleton(
  { className, ...rest },
  ref,
) {
  return (
    <div
      role="progressbar"
      aria-label={rest['aria-labelledby'] ? undefined : 'Loading'}
      {...rest}
      ref={ref}
      className={mergeClasses(skeletonClassNames.root, className)}
    />
  );
});

/** Placeholder for a line of text, an image or a button. */
export const SkeletonItem = forwardRef<HTMLDivElement, SkeletonItemProps>(function SkeletonItem(
  { shape = 'text', width = shape === 'circle' ? 32 : '100%', height, className, style, ...rest },
  ref,
) {
  const styles = useStyles();
  return (
    <div
      aria-hidden
      {...rest}
      ref={ref}
      className={mergeClasses(
        skeletonItemClassNames.root,
        styles.item,
        shape !== 'text' && styles.fill,
        styles[shape],
        className,
      )}
      style={{ width, ...(shape === 'rectangle' && { height }), ...style }}
    />
  );
});
