# Alpzen UI Library

Free and open source React components with the Alpzen design. The API follows the patterns of
Fluent UI React v9: a provider with a theme, slots, design tokens and `makeStyles`.

> Status: early development, not published to npm yet. Available: Accordion, Badge,
> Button, Card, Checkbox, Dialog, Field, Input, Menu, Radio, Select, Switch, Table, Tabs, Textarea, Tooltip.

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

Choose how dense the interface is, for a whole app or a part of it:

```tsx
<AlpzenProvider theme={alpzenDarkTheme} density="compact">
```

Use your own brand with `createLightTheme(brand)` and `createDarkTheme(brand)`, where `brand` is a
ramp of 16 colors from dark to light. Nested providers accept a partial theme.

React 18 and 19 are supported.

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
```

See [CONTRIBUTING.md](CONTRIBUTING.md) and
[Creating a component](docs/creating-a-component.md).

## License

[MIT](LICENSE)
