import { createElement, Fragment, isValidElement } from 'react';
import type {
  ComponentPropsWithRef,
  ComponentType,
  ElementType,
  JSX,
  ReactElement,
  ReactNode,
} from 'react';

type IntrinsicElement = keyof JSX.IntrinsicElements;
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- accepts components with any props
type SlotType = IntrinsicElement | ComponentType<any>;

/** Replaces how a slot is rendered. Receives the element type and the final props. */
export type SlotRenderFunction<Props = Record<string, unknown>> = (
  Component: ElementType,
  props: Props,
) => ReactNode;

type SlotProps<Type extends SlotType> = Omit<ComponentPropsWithRef<Type>, 'children' | 'as'> & {
  children?: ReactNode | SlotRenderFunction<Omit<ComponentPropsWithRef<Type>, 'children'>>;
};

type AlternateProps<Type extends IntrinsicElement> = Type extends IntrinsicElement
  ? { as: Type } & SlotProps<Type>
  : never;

/** Content that can be passed to a slot directly, without a props object. */
export type SlotShorthand = string | number | ReactElement | readonly ReactNode[];

/**
 * A replaceable part of a component. Accepts content (`icon={<Add />}`), a props object
 * (`icon={{ children: <Add />, className: 'x' }}`), or `null`/`false` to remove the slot.
 */
export type Slot<Type extends SlotType, Alternate extends IntrinsicElement = never> =
  | SlotShorthand
  | (SlotProps<Type> & { as?: Type extends IntrinsicElement ? Type : never })
  | AlternateProps<Alternate>
  | null
  | false;

const elementTypeKey = Symbol.for('alpzen.slot.elementType');
const renderFunctionKey = Symbol.for('alpzen.slot.renderFunction');

/** A slot whose shorthand and default props have been resolved. */
export type ResolvedSlot<Type extends SlotType = 'span'> = Omit<
  ComponentPropsWithRef<Type>,
  'children' | 'as'
> & {
  children?: ReactNode;
  [elementTypeKey]: ElementType;
  [renderFunctionKey]?: SlotRenderFunction;
};

interface SlotOptions<Type extends SlotType> {
  elementType: Type;
  defaultProps?: Partial<ComponentPropsWithRef<Type>>;
}

const isShorthand = (value: unknown): value is SlotShorthand =>
  typeof value === 'string' ||
  typeof value === 'number' ||
  Array.isArray(value) ||
  isValidElement(value);

/** Resolves a slot that is always rendered, such as `root`. */
const always = <Type extends SlotType>(
  value: object | SlotShorthand | null | false | undefined,
  { elementType, defaultProps }: SlotOptions<Type>,
): ResolvedSlot<Type> => {
  const props = (isShorthand(value) ? { children: value } : value || {}) as Record<string, unknown>;
  const { as, children, ...rest } = { ...defaultProps, ...props };

  const resolved: Record<string | symbol, unknown> = {
    ...rest,
    [elementTypeKey]: as ?? elementType,
  };
  if (typeof children === 'function') {
    resolved[renderFunctionKey] = children;
    resolved.children = defaultProps?.children;
  } else {
    resolved.children = children;
  }
  return resolved as ResolvedSlot<Type>;
};

/** Resolves a slot that is only rendered when it has a value, or with `renderByDefault`. */
const optional = <Type extends SlotType>(
  value: object | SlotShorthand | null | false | undefined,
  { renderByDefault = false, ...options }: SlotOptions<Type> & { renderByDefault?: boolean },
): ResolvedSlot<Type> | undefined => {
  if (value === null || value === false || (value === undefined && !renderByDefault)) {
    return undefined;
  }
  return always(value, options);
};

export const slot = { always, optional };

/** Renders a resolved slot. Children passed here replace the children of the slot. */
export const renderSlot = <Type extends SlotType>(
  resolved: ResolvedSlot<Type> | undefined,
  ...children: ReactNode[]
): ReactElement | null => {
  if (!resolved) {
    return null;
  }
  const {
    [elementTypeKey]: elementType,
    [renderFunctionKey]: renderFunction,
    ...props
  } = resolved as ResolvedSlot;

  if (renderFunction) {
    const finalProps = children.length
      ? { ...props, children: createElement(Fragment, null, ...children) }
      : props;
    return createElement(Fragment, null, renderFunction(elementType, finalProps));
  }
  return createElement(elementType, props, ...children);
};
