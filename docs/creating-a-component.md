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

Components without slots, such as `TableCell`, can live in a single file.

Add a story in `apps/storybook/stories`.

## Visual style

Soft and flat: surfaces and spacing separate things, not lines. Only what floats looks lit, by one
light in front of and slightly above the screen.

- **Buttons:** one flat color, without gradient, edge light or shadow. `primary` has the brand color,
  `secondary` a light tint of it. Corners are `rounded` by default, `circular` is a choice per button.
- **Elevation:** `shadow2` for resting cards, `shadow4` for the selected part of a control, `shadow8`
  for cards under the pointer, `shadow16` for menus and popovers, `shadow28` and `shadow64` for
  dialogs. Never write custom shadows.
- **Borders:** cards have none. Dividers and outlines are thin and translucent
  (`colorNeutralStroke2`, `colorNeutralStroke1`), so they adapt to the surface below. Lines that are
  needed to recognize a control, such as the outline of a field or checkbox, use
  `colorNeutralStrokeControl`. Give surfaces a transparent border, which shows in high contrast mode.
- **Corners:** `borderRadiusMedium` for controls, `borderRadiusLarge` and `borderRadiusXLarge` for
  surfaces, together with `cornerShapeSmooth`. An inner radius is the outer radius minus the padding.
- **Surfaces:** from back to front: navigation `colorNeutralBackground3`, page
  `colorNeutralBackground2`, cards `colorNeutralBackground1`, selected parts of
  controls `colorNeutralBackgroundControl`, menus and dialogs `colorNeutralBackgroundFloating`. In the dark
  theme each step is lighter, because it is closer to the light.
- **Color:** one primary action per view. Everything else stays neutral.
- **Hover:** always use `createHoverStyle`, never a plain `:hover`, which would stick on touch devices.
  Things without a fill get `colorSubtleBackgroundHover`.
- **Press:** `:active` reacts within `durationUltraFast` and fades back slowly. Buttons add
  `createPressStyle`, which also shrinks them slightly. Table rows and fields do not move.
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
- **Client directive:** start files that use hooks, context or `makeStyles` with `'use client'`.
- **Imports:** relative imports end in `.js`, so that the published types work everywhere.
