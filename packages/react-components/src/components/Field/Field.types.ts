import type { AriaAttributes, ComponentPropsWithoutRef, ReactNode } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';

/** Props that connect a control with the label and messages of its field. */
export interface FieldControlProps {
  id?: string | undefined;
  required?: boolean | undefined;
  'aria-labelledby'?: AriaAttributes['aria-labelledby'];
  'aria-describedby'?: AriaAttributes['aria-describedby'];
  'aria-invalid'?: AriaAttributes['aria-invalid'];
  'aria-required'?: AriaAttributes['aria-required'];
}

export interface FieldOwnProps {
  /** One control. Pass a function to connect a control that is not from this library. */
  children?: ReactNode | ((controlProps: FieldControlProps) => ReactNode);
  /** Label above the control. The field connects it to the control. */
  label?: Slot<'label'>;
  /** Help that is always visible. */
  hint?: Slot<'div'>;
  /** Result of the validation, shown below the control. */
  validationMessage?: Slot<'div'>;
  /** Icon before the validation message. Pass `null` to remove it. */
  validationIcon?: Slot<'span'>;
  /** @default 'error' with a validation message, otherwise 'none' */
  validationState?: 'none' | 'error' | 'warning' | 'success';
  /** Marks the label and makes the control required. */
  required?: boolean;
  /** Position of the label. @default 'vertical' */
  orientation?: 'vertical' | 'horizontal';
}

export type FieldProps = FieldOwnProps & Omit<ComponentPropsWithoutRef<'div'>, keyof FieldOwnProps>;

export interface FieldContextValue {
  controlId: string;
  labelId: string | undefined;
  describedBy: string | undefined;
  invalid: boolean;
  required: boolean;
}

export interface FieldState extends Required<
  Pick<FieldOwnProps, 'validationState' | 'required' | 'orientation'>
> {
  context: FieldContextValue;
  root: ResolvedSlot<'div'>;
  label: ResolvedSlot<'label'> | undefined;
  hint: ResolvedSlot<'div'> | undefined;
  validationMessage: ResolvedSlot<'div'> | undefined;
  validationIcon: ResolvedSlot<'span'> | undefined;
  requiredClassName?: string;
  control: ReactNode;
}
