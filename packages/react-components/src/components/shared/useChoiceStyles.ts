'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import { createTransitionStyle } from '../../utilities/index.js';
import type { ChoiceState } from './choice.types.js';

const useStyles = makeStyles({
  root: {
    position: 'relative',
    // Keeps the z-index of the input inside.
    isolation: 'isolate',
    display: 'inline-flex',
    alignItems: 'flex-start',
    boxSizing: 'border-box',
    width: 'fit-content',
    maxWidth: '100%',
    verticalAlign: 'middle',
    fontFamily: tokens.fontFamilyBase,
    color: tokens.colorNeutralForeground1,
  },
  rootBefore: { flexDirection: 'row-reverse' },

  // Invisible, but on top of the indicator, so that it receives clicks and touch.
  input: {
    position: 'absolute',
    zIndex: 1,
    top: 0,
    insetInlineStart: 0,
    boxSizing: 'border-box',
    height: '100%',
    margin: 0,
    opacity: 0,
    cursor: 'pointer',
    ':active + span': { transitionDuration: tokens.durationUltraFast },
    ':disabled': { cursor: 'not-allowed' },
    ':disabled ~ label': { color: tokens.colorNeutralForegroundDisabled, cursor: 'not-allowed' },
    ':focus-visible + span': {
      outlineWidth: tokens.strokeWidthThick,
      outlineStyle: 'solid',
      outlineColor: tokens.colorStrokeFocus,
      outlineOffset: '2px',
    },
  },
  inputBefore: { insetInlineStart: 'auto', insetInlineEnd: 0 },

  indicator: {
    position: 'relative',
    flexShrink: 0,
    boxSizing: 'border-box',
    ...createTransitionStyle('background-color, border-color'),
  },

  label: { cursor: 'pointer' },
  medium: {
    paddingBlock: `calc((${tokens.controlHeightMedium} - ${tokens.lineHeightBase300}) / 2)`,
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
  },
  large: {
    paddingBlock: `calc((${tokens.controlHeightLarge} - ${tokens.lineHeightBase400}) / 2)`,
    fontSize: tokens.fontSizeBase400,
    lineHeight: tokens.lineHeightBase400,
  },
  after: { paddingInlineStart: tokens.spacingS },
  before: { paddingInlineEnd: tokens.spacingS },
});

interface ChoiceClassNames {
  root: string;
  input: string;
  indicator: string;
  label: string;
}

/** Adds the styles shared by checkbox, radio and switch, and those of the component. */
export const useChoiceStyles = <State extends ChoiceState>(
  state: State,
  classNames: ChoiceClassNames,
  own: { input: string; indicator: string },
): State => {
  const styles = useStyles();
  const { size, labelPosition, root, input, indicator, label } = state;
  const before = labelPosition === 'before';
  return {
    ...state,
    root: {
      ...root,
      className: mergeClasses(
        classNames.root,
        styles.root,
        before && styles.rootBefore,
        root.className,
      ),
    },
    input: {
      ...input,
      className: mergeClasses(
        classNames.input,
        styles.input,
        before && styles.inputBefore,
        own.input,
        input.className,
      ),
    },
    indicator: {
      ...indicator,
      className: mergeClasses(
        classNames.indicator,
        styles.indicator,
        own.indicator,
        indicator.className,
      ),
    },
    label: label && {
      ...label,
      className: mergeClasses(
        classNames.label,
        styles.label,
        styles[size],
        styles[labelPosition],
        label.className,
      ),
    },
  };
};
