import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import type { FieldState } from './Field.types.js';
import { FieldContext } from './FieldContext.js';

/** Markup of the field. */
export const renderField = (state: FieldState): ReactElement | null => {
  const { root, label, hint, validationMessage, validationIcon } = state;
  return renderSlot(
    root,
    label &&
      renderSlot(
        label,
        label.children,
        state.required && (
          <span className={state.requiredClassName} aria-hidden>
            {' *'}
          </span>
        ),
      ),
    <FieldContext.Provider value={state.context}>{state.control}</FieldContext.Provider>,
    validationMessage &&
      renderSlot(
        validationMessage,
        renderSlot(validationIcon),
        <span>{validationMessage.children}</span>,
      ),
    renderSlot(hint),
  );
};
