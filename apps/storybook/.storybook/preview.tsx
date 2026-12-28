import '@fontsource-variable/inter';
import { alpzenDarkTheme, alpzenLightTheme, AlpzenProvider } from '@alpzen/react-components';
import type { Preview } from '@storybook/react-vite';

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
    // Storybook opens the first page, which should be a component.
    options: { storySort: { order: ['*', 'About'] } },
  },
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: { icon: 'mirror', items: ['light', 'dark'], dynamicTitle: true },
    },
    density: {
      description: 'Density',
      toolbar: {
        icon: 'component',
        items: ['compact', 'comfortable', 'spacious'],
        dynamicTitle: true,
      },
    },
    dir: {
      description: 'Text direction',
      toolbar: { icon: 'transfer', items: ['ltr', 'rtl'], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light', density: 'comfortable', dir: 'ltr' },
  decorators: [
    (Story, { globals }) => (
      <AlpzenProvider
        theme={globals.theme === 'dark' ? alpzenDarkTheme : alpzenLightTheme}
        density={globals.density}
        dir={globals.dir === 'rtl' ? 'rtl' : 'ltr'}
        style={{ padding: 24 }}
      >
        <Story />
      </AlpzenProvider>
    ),
  ],
};

export default preview;
