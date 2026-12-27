# @alpzen/react-components

Free and open source React components with the Alpzen design.

```sh
npm install @alpzen/react-components
```

```tsx
import { AlpzenProvider, alpzenLightTheme, Button } from '@alpzen/react-components';

export const App = () => (
  <AlpzenProvider theme={alpzenLightTheme}>
    <Button appearance="primary">Save</Button>
  </AlpzenProvider>
);
```

React 18 and 19 are supported. The API can still change in every minor version (0.x).

Documentation: https://github.com/alpzen-ch/alpzen-ui-library
