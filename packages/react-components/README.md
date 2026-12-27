# @alpzen/react-components

Free and open source React components for calm, clear products: light and dark theme, your brand colors,
three densities and accessibility from the start. The API follows the patterns of Fluent UI React v9.

**[Website](https://ui.alpzen-group.ch/)** ·
**[All components in Storybook](https://storybook.alpzen-group.ch/)** ·
**[Source code](https://github.com/alpzen-ch/alpzen-ui-library)**

![Example dashboard built with the components](https://raw.githubusercontent.com/alpzen-ch/alpzen-ui-library/main/docs/images/dashboard-light.png)

## Installation

```sh
npm install @alpzen/react-components
```

## Usage

```tsx
import { AlpzenProvider, alpzenLightTheme, Button, Field, Input } from '@alpzen/react-components';

export const App = () => (
  <AlpzenProvider theme={alpzenLightTheme}>
    <Field label="Email" required>
      <Input type="email" />
    </Field>
    <Button appearance="primary">Save</Button>
  </AlpzenProvider>
);
```

- **Themes:** `alpzenLightTheme`, `alpzenDarkTheme`, or your own with `createLightTheme(brand)` and
  `createDarkTheme(brand)`.
- **Density:** `density="compact"`, `"comfortable"` or `"spacious"` on the provider.
- **Your own styles:** `makeStyles` and `tokens` work for your components too.

## With AI tools

The package contains a guide for AI tools: every component with its props and a tested example. It has the same
version as the code, so nothing is guessed or outdated. Add this to the `AGENTS.md` or `CLAUDE.md` of your project:

```md
The UI is built with @alpzen/react-components. Before you write or change UI, read
node_modules/@alpzen/react-components/llms.txt and use only what is described there.
```

## Support

React 18 and 19, also with server rendering. ES modules only. Chrome and Edge 114, Safari 17 and
Firefox 125, or newer.

Early development: the API can still change in every minor version (0.x). See the
[changelog](https://github.com/alpzen-ch/alpzen-ui-library/blob/main/CHANGELOG.md).

## License

MIT
