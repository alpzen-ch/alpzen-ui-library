import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { expect, it } from 'vitest';
import { alpzenDarkTheme, alpzenLightTheme } from '../theme/index.js';
import { AlpzenProvider, useAlpzen } from './index.js';

const Probe = () => {
  const { theme, dir } = useAlpzen();
  return <span data-testid="probe">{`${dir} ${theme.colorScheme} ${theme.spacingM}`}</span>;
};

it('sets the theme as CSS variables and uses the light theme by default', () => {
  render(<AlpzenProvider data-testid="root" />);
  const root = screen.getByTestId('root');
  expect(root.style.getPropertyValue('--alp-colorBrandBackground')).toBe(
    alpzenLightTheme.colorBrandBackground,
  );
  expect(root).toHaveAttribute('dir', 'ltr');
});

it('merges partial nested themes and inherits the direction', () => {
  render(
    <AlpzenProvider theme={alpzenDarkTheme} dir="rtl">
      <AlpzenProvider theme={{ spacingM: '99px' }}>
        <Probe />
      </AlpzenProvider>
    </AlpzenProvider>,
  );
  expect(screen.getByTestId('probe')).toHaveTextContent('rtl dark 99px');
});

it('forwards ref, className and style', () => {
  const ref = createRef<HTMLDivElement>();
  render(<AlpzenProvider ref={ref} className="custom" style={{ padding: 4 }} />);
  expect(ref.current).toHaveClass('alp-AlpzenProvider', 'custom');
  expect(ref.current).toHaveStyle({ padding: '4px' });
});
