# Alpzen UI Library

[![npm](https://img.shields.io/npm/v/@alpzen/react-components)](https://www.npmjs.com/package/@alpzen/react-components)
[![CI](https://github.com/alpzen-ch/alpzen-ui-library/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/alpzen-ch/alpzen-ui-library/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Free and open source React components with the Alpzen design. The API follows the patterns of
Fluent UI React v9: a provider with a theme, slots, design tokens and `makeStyles`.

> Status: early development. The API can still change in every minor version (0.x). Available: Accordion, Avatar,
> Badge, Breadcrumb, Button, Card, Checkbox, Dialog, Divider, Field, Input, Link, Menu, MessageBar,
> Popover, ProgressBar, Radio, Select, Skeleton, Spinner, Switch, Table, Tabs, Textarea, Toast, Tooltip.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/dashboard-dark.png">
  <img alt="Example dashboard built with the components" src="docs/images/dashboard-light.png">
</picture>

**[Website](https://ui.alpzen-group.ch/)** · **[All components in Storybook](https://storybook.alpzen-group.ch/)**

## Why this library

- **Finished look:** light and dark theme, own brand colors and three densities, without setup.
- **Open inside:** replace every part with slots, or use only the behavior and add your own styles.
- **Built on the browser:** native dialog and popover instead of portals and `z-index`.
- **Tested:** every story is checked for accessibility, in Chromium, Firefox and WebKit.

If you need a large, proven set of components today, look at
[Fluent UI](https://github.com/microsoft/fluentui), whose API this library follows.

## Installation

```sh
npm install @alpzen/react-components
```

## Usage

```tsx
import { AlpzenProvider, alpzenLightTheme, Button } from '@alpzen/react-components';

export const App = () => (
  <AlpzenProvider theme={alpzenLightTheme}>
    <Button appearance="primary">Save</Button>
  </AlpzenProvider>
);
```

Style your own components with the same tokens:

```tsx
import { makeStyles, tokens } from '@alpzen/react-components';

const useStyles = makeStyles({
  card: { padding: tokens.spacingL, borderRadius: tokens.borderRadiusLarge },
});
```

Build forms with `Field`, which connects label, help and error message with the control:

```tsx
<Field label="Email" required validationMessage={error}>
  <Input type="email" value={email} onChange={(_, data) => setEmail(data.value)} />
</Field>
```

Tell people what happened with a toast. Place one `ToastProvider` inside the `AlpzenProvider`:

```tsx
const { showToast } = useToastController();
const id = showToast({ title: 'Saving', icon: <Spinner size="small" />, timeout: 0 });
await save();
showToast({ id, intent: 'success', title: 'Saved' }); // replaces the first one
```

Choose how dense the interface is, for a whole app or a part of it:

```tsx
<AlpzenProvider theme={alpzenDarkTheme} density="compact">
```

Use your own brand with `createLightTheme(brand)` and `createDarkTheme(brand)`, where `brand` is a
ramp of 16 colors from dark to light. Nested providers accept a partial theme.

## Support

- React 18 and 19, also with server rendering. The package contains ES modules only.
- Chrome and Edge 114, Safari 17 and Firefox 125, or newer. Overlays need the Popover API. Newer
  details, such as smooth corners, are left out where they are missing.

## Development

Requires Node.js 24.15 or newer.

```sh
npm install
npm start       # Storybook on http://localhost:6006
npm test

# Browser tests: clicks, accessibility and screenshots of every story
npx playwright install chromium
npm run build:storybook
npm run test:browser
npm run test:browser:update   # accept intended visual changes

# The same without screenshots, also in Firefox and Safari's engine
npx playwright install --with-deps firefox webkit
npm run test:browser:all
```

Changes are listed in the [changelog](CHANGELOG.md).

## With AI tools

The package contains a guide for AI tools: every component with its props and a tested example. It has the same
version as the code, so nothing is guessed or outdated. Add this to the `AGENTS.md` or `CLAUDE.md` of your project:

```md
The UI is built with @alpzen/react-components. Before you write or change UI, read
node_modules/@alpzen/react-components/llms.txt and use only what is described there.
```

In [our small test](docs/ai-test.md), 16 of 16 generated interfaces compiled with the guide, and 2 of 16 without.

## Join in

Designers and developers are welcome, also with a first contribution. [CONTRIBUTING.md](CONTRIBUTING.md)
shows how to start, and [Creating a component](docs/creating-a-component.md) how a component is made.
Everyone follows the [code of conduct](CODE_OF_CONDUCT.md). Please report security problems
[privately](SECURITY.md).

## License

[MIT](LICENSE). Made in Switzerland by [Tim Flavio Ineichen](https://tim.alpzen-group.ch/en/) and Alpzen.
