# @alpzen/react-components {{version}}

React components for calm, clear products: light and dark theme, brand colors, three densities and
accessibility built in. This file describes the whole library for AI tools. It is generated from the source
code, so prefer it to what you remember. If a component or prop is not in this file, it does not exist.

## Setup

```sh
npm install @alpzen/react-components
```

Place one `AlpzenProvider` around the app, and one `ToastProvider` inside it if the app shows toasts. There is no
CSS file to import.

```tsx
import { AlpzenProvider, alpzenLightTheme, ToastProvider } from '@alpzen/react-components';

export const Root = () => (
  <AlpzenProvider theme={alpzenLightTheme} density="comfortable">
    <ToastProvider>
      <App />
    </ToastProvider>
  </AlpzenProvider>
);
```

- React 18 and 19, ES modules only. Everything is imported from `@alpzen/react-components`, never from a subpath.
- The font is Inter, if the app loads it (for example with `@fontsource-variable/inter`), otherwise the system font.
- With server rendering, wrap the app in `RendererProvider` with a `createDOMRenderer()`, and put
  `renderToStyleElements(renderer)` into the head.

## Rules

1. **Change handlers get two arguments:** `(event, data)`. The new value is in `data`: `onChange={(_, data) => setName(data.value)}`.
   For `Checkbox` and `Switch` it is `data.checked`, for overlays `data.open`.
2. **State:** pass `value`, `checked` or `open` to keep the state yourself, or the `default…` prop to leave it to the component.
3. **Slots:** props of the type `Slot` take a text, an element, or an object with props: `label="Name"` or
   `label={{ children: 'Name', className: styles.label }}`. `null` removes a slot that shows by default.
4. **Labels:** every field needs a `Field`, and every button with only an icon needs an `aria-label`.
5. **Errors:** put `validationMessage` on the `Field`, not on the control. It also makes the control invalid.
6. **One primary button** per view. The others stay `secondary`, `outline` or `subtle`. There is no danger button.
7. **Icons are not included.** Pass an SVG with `width="1em"`, `height="1em"` and `currentColor`, or an icon library
   of the app.
8. **Layout is not included.** There is no `Stack`, `Grid`, `Box` or `Text`. Use HTML elements with `makeStyles`.
9. **Overlays need no portal and no `z-index`.** `Dialog`, `Menu`, `Popover`, `Tooltip` and toasts use the top layer
   of the browser.

### If you know Fluent UI

The patterns are the same, but this is not Fluent UI. These names are different:

| Fluent UI                                 | Here                                                     |
| ----------------------------------------- | -------------------------------------------------------- |
| `FluentProvider`, `webLightTheme`         | `AlpzenProvider`, `alpzenLightTheme`                     |
| `Dropdown`, `Option`, `Combobox`          | `Select` with native `<option>`                          |
| `MenuList`                                | not needed, `MenuItem` goes directly into `MenuPopover`  |
| `MessageBarBody`, `MessageBarTitle`       | `title` and `children` of `MessageBar`                   |
| `useToastController(id)`, `dispatchToast` | `useToastController()`, `showToast({ title })`           |
| `Toaster`                                 | `ToastProvider`                                          |
| `Persona`                                 | `Avatar` next to your own text                           |
| `Text`, `Title1`, `Body1`                 | HTML elements with `...typography.title` in `makeStyles` |
| `tokens.spacingHorizontalM`               | `tokens.spacingM`                                        |

### Not available yet

Combobox, Date Picker, Drawer, Slider and Tree. Use a native element such as `<Input>` or `<select>`, or tell the user.

## Styling

Style with `makeStyles`, outside the component, and only with `tokens`, so that themes and densities keep working. Merge
class names with `mergeClasses`, the most important one last. Never join them as strings.

```tsx
import { makeStyles, mergeClasses, shorthands, tokens, typography } from '@alpzen/react-components';

const useStyles = makeStyles({
  page: { backgroundColor: tokens.colorNeutralBackground2, color: tokens.colorNeutralForeground1 },
  title: { ...typography.pageTitle, margin: 0 },
  hint: { ...typography.caption, color: tokens.colorNeutralForeground2 },
  list: { display: 'grid', gap: tokens.spacingM },
  error: { ...shorthands.borderColor(tokens.colorDangerStroke) },
});

const Page = ({ className }: { className?: string }) => {
  const styles = useStyles();
  return <main className={mergeClasses(styles.page, className)}>…</main>;
};
```

- Text roles in `typography`: `caption`, `captionStrong`, `body`, `label`, `subtitle`, `title`, `pageTitle`, `figure`, `display`.
- Page: `colorNeutralBackground2`. Card: `Card`, or `colorNeutralBackground1`. Area inside a card: `colorNeutralBackgroundNested`.
- Text: `colorNeutralForeground1`, less important `colorNeutralForeground2`.

All tokens:

{{tokens}}

## Themes

`alpzenLightTheme` and `alpzenDarkTheme` are ready to use. For an own brand, pass 16 shades from dark to light:

```tsx
import { createDarkTheme, createLightTheme, type BrandVariants } from '@alpzen/react-components';

const brand: BrandVariants = {
  10: '#071b2e',
  20: '#0a2946',
  30: '#0c375f',
  40: '#0d4579',
  50: '#0e5290',
  60: '#0e5fa6',
  70: '#0e6aba',
  80: '#0f74cc',
  90: '#1a87e6',
  100: '#3f9beb',
  110: '#64aff0',
  120: '#89c3f4',
  130: '#a9d3f7',
  140: '#c4e1fa',
  150: '#d5e9fb',
  160: '#e5f1fc',
};
export const light = createLightTheme(brand);
export const dark = createDarkTheme(brand);
```

White text sits on step 80, so it needs a contrast of at least 4.5 to white.

# Components

Props marked as required have to be set, all others are optional.
