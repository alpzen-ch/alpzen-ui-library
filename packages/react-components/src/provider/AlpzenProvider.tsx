'use client';

import { makeStyles, mergeClasses, TextDirectionProvider } from '@griffel/react';
import { forwardRef, useMemo } from 'react';
import type { ComponentPropsWithoutRef, CSSProperties } from 'react';
import { densityTokens, themeToCSSVariables, tokens } from '../theme/index.js';
import type { Density, PartialTheme } from '../theme/index.js';
import { AlpzenContext, useAlpzen } from './AlpzenContext.js';

export interface AlpzenProviderProps extends Omit<ComponentPropsWithoutRef<'div'>, 'dir'> {
  /** Merged over the theme of the parent provider, so nested themes can be partial. */
  theme?: PartialTheme;
  /**
   * Size and spacing of all components. Inherited from the parent provider, `comfortable` by
   * default. Wins over the same tokens in `theme`.
   */
  density?: Density;
  /** Text direction. Inherited from the parent provider, `ltr` by default. */
  dir?: 'ltr' | 'rtl';
}

const useStyles = makeStyles({
  root: {
    colorScheme: tokens.colorScheme,
    color: tokens.colorNeutralForeground1,
    backgroundColor: tokens.colorNeutralBackground1,
    fontFamily: tokens.fontFamilyBase,
    fontSize: tokens.fontSizeBase300,
    fontWeight: tokens.fontWeightRegular,
    lineHeight: tokens.lineHeightBase300,
    textAlign: 'start',
  },
});

export const alpzenProviderClassNames = { root: 'alp-AlpzenProvider' };

/** Provides the theme and text direction to all components inside. */
export const AlpzenProvider = forwardRef<HTMLDivElement, AlpzenProviderProps>(
  function AlpzenProvider({ theme, density, dir, className, style, children, ...rest }, ref) {
    const parent = useAlpzen();
    const resolvedDir = dir ?? parent.dir;
    const resolvedDensity = density ?? parent.density;
    const value = useMemo(
      () => ({
        theme: {
          ...parent.theme,
          ...theme,
          ...(resolvedDensity && densityTokens[resolvedDensity]),
        },
        density: resolvedDensity,
        dir: resolvedDir,
      }),
      [parent.theme, theme, resolvedDensity, resolvedDir],
    );
    const variables = useMemo(() => themeToCSSVariables(value.theme), [value.theme]);

    return (
      <AlpzenContext.Provider value={value}>
        <TextDirectionProvider dir={resolvedDir}>
          <Root
            {...rest}
            ref={ref}
            dir={resolvedDir}
            className={className}
            style={{ ...(variables as CSSProperties), ...style }}
          >
            {children}
          </Root>
        </TextDirectionProvider>
      </AlpzenContext.Provider>
    );
  },
);

/** Separate component, so that its styles are resolved with the new text direction. */
const Root = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>(function Root(
  { className, ...rest },
  ref,
) {
  const styles = useStyles();
  return (
    <div
      {...rest}
      ref={ref}
      className={mergeClasses(alpzenProviderClassNames.root, styles.root, className)}
    />
  );
});
