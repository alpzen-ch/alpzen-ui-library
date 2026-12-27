# @alpzen/react-components

Free and open source React components with the Alpzen design.

![Example dashboard built with the components](https://raw.githubusercontent.com/alpzen-ch/alpzen-ui-library/main/docs/images/dashboard-light.png)

[Try all components in Storybook](https://alpzen-ch.github.io/alpzen-ui-library/)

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

React 18 and 19 are supported, in Chrome and Edge 114, Safari 17, Firefox 125 and newer. The API can still change in every minor version (0.x).

Documentation: https://github.com/alpzen-ch/alpzen-ui-library
