# Creating a component

Use [`Button`](../packages/react-components/src/components/Button) as the template. Every component
has its own folder in `packages/react-components/src/components`:

| File                 | Content                                                            |
| -------------------- | ------------------------------------------------------------------ |
| `Button.types.ts`    | Props and state                                                    |
| `useButton.ts`       | Behavior and accessibility: turns props into state, without styles |
| `useButtonStyles.ts` | Design: returns the state with class names added                   |
| `renderButton.ts`    | Markup: renders the slots of the state                             |
| `Button.tsx`         | Connects the three parts with `forwardRef`                         |
| `Button.test.tsx`    | Behavior, keyboard, ref and axe tests                              |
| `index.ts`           | Public exports, re-exported in `src/index.ts`                      |

Every component that forwards a ref is also listed in `components/conformance.test.tsx`, which checks the
rules they all share: ref, class name, style, native props, server rendering and hydration.

Components without slots, such as `TableCell`, can live in a single file.

Add an example in `packages/react-components/llms/examples.tsx` and run `npm run build:llms`. It goes into
`llms.txt`, the guide for AI tools, together with the comments of the props. Every prop needs one.

Add a story in `apps/storybook/stories`. Every story is also a browser test: it is checked with axe and
compared with a screenshot in light and dark.

## Visual style

Soft and flat: surfaces and spacing separate things, not lines. Only what floats looks lit. All
visual decisions are tokens, and ESLint reports fixed colors, sizes and shadows in components.

- **Light:** one source, in front of and slightly above the screen. A theme sets it with
  `lightShadowColor`, `lightShadowStrength`, `lightHighlightStrength`, `lightOffsetX` and
  `lightOffsetY`. All shadows follow.
- **Elevation:** use the token that says what something is: `elevationSunken` (tracks, nested areas),
  `elevationFlat`, `elevationCard`, `elevationControl` (selected segment, thumb), `elevationRaised`
  (hovered or open card), `elevationDropdown`, `elevationPopover`, `elevationDialog`. Never use
  `shadow2` to `shadow64` directly.
- **Surfaces:** from back to front: navigation `colorNeutralBackground3`, page
  `colorNeutralBackground2`, card `colorNeutralBackground1`, floating layer
  `colorNeutralBackgroundFloating` with `gradientFloating`. Areas inside a card use
  `colorNeutralBackgroundNested`. In the dark theme, closer surfaces are lighter.
- **Buttons:** one flat color, without gradient, edge light or shadow. `primary` has the brand color,
  `secondary` a light tint of it. Corners are `rounded` by default, `circular` is a choice per button.
- **Borders:** cards have none. Dividers and outlines are thin and translucent
  (`colorNeutralStroke2`, `colorNeutralStroke1`). Lines that are needed to recognize a control, such
  as the outline of a field, use `colorNeutralStrokeControl`. Give surfaces a transparent border,
  which shows in high contrast mode.
- **Corners:** `borderRadiusMedium` for controls, `borderRadiusLarge` and `borderRadiusXLarge` for
  surfaces, together with `cornerShapeSmooth`. An inner radius is the outer radius minus the padding.
- **Density:** take heights and inner spacing from `controlHeight…`, `controlPadding…`,
  `fieldPadding…`, `rowHeight…`, `surfacePadding…` and `surfaceGap…`. Controls of one size are equally high.
- **Typography:** spread a role from `typography`, such as `...typography.label`.
- **Icons:** 16, 20 or 24px (`iconSizeSmall`, `iconSizeMedium`, `iconSizeLarge`) with a 1.5px line.
  Icons inside components come from `components/shared/Icon.tsx`.
- **Color:** one primary action per view. Everything else stays neutral.
- **Hover:** always use `createHoverStyle`, never a plain `:hover`, which would stick on touch devices.
  Things without a fill get `colorSubtleBackgroundHover`.
- **Press:** `:active` reacts within `durationUltraFast` and fades back slowly. Buttons add
  `createPressStyle`, which also shrinks them slightly. Table rows and fields do not move.
- **Motion:** use `createTransitionStyle(properties, motion)` with `state`, `appear`, `move` or
  `expand`. It respects reduced motion.
- **Structure:** group with spacing first, then a thin line, and only then with another card.

## Rules

- **Slots:** make every replaceable part a `Slot`. Resolve it with `slot.always` or `slot.optional`
  and render it with `renderSlot`.
- **Styles:** set borders with `shorthands`, for example `...shorthands.borderColor(…)`. Use only `tokens`, no fixed colors. Pass the consumer's `className` last to
  `mergeClasses`. Use logical values such as `start` and check the story in RTL.
- **Overriding styles:** override a property with the same property. Do not mix `padding` with
  `paddingInline`, or `margin` with `marginInline`: the result would depend on the render order.
- **State:** support controlled and uncontrolled use with `useControllableState`. Callbacks have the
  signature `onChange(event, data)`.
- **Naming:** reuse `appearance`, `size` and `shape` with the values known from `Button`.
- **Accessibility:** use native elements where possible, `createFocusOutlineStyle` for focus, and
  the [ARIA patterns](https://www.w3.org/WAI/ARIA/apg/patterns/) for everything else.
- **Form controls:** pass the native props through `useFieldControlProps`, so that a surrounding `Field`
  can label and describe the control. Prefer native inputs and style them with `:checked`, `:enabled` and `:disabled`, so
  that form reset and `<fieldset disabled>` work. `components/shared` has the frame of text fields
  and the base of checkbox, radio and switch.
- **Overlays:** use the native `<dialog>` for modal windows and `usePopover` for everything next to a
  trigger. Both use the top layer of the browser, so no portal and no `z-index` is needed. Add props
  to the trigger with `useTriggerElement`.
- **Messages:** a `Toast` says what just happened, a `MessageBar` says what holds for the page, and the
  message of a `Field` says what is wrong with one value.
- **Loading:** use `Skeleton` where content will appear, `Spinner` for something that is being
  done, and `ProgressBar` when it takes longer and you know how much is left. All of them can be
  understood without movement.
- **Modal windows:** register them with `addModal`, so that toasts stay usable above them.
- **Client directive:** start files that use hooks, context or `makeStyles` with `'use client'`.
- **Imports:** relative imports end in `.js`, so that the published types work everywhere.
