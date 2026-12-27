import { render } from '@testing-library/react';
import axe from 'axe-core';
import type { ComponentType } from 'react';
import { expect, it, vi } from 'vitest';
import { AlpzenProvider, ToastProvider } from '../src/index.js';
import * as examples from './examples.js';

// AI tools copy these examples, so they have to be right.
it.each(Object.entries<ComponentType>(examples))('%s works', async (_, Example) => {
  const error = vi.spyOn(console, 'error').mockImplementation(() => {});
  const { container } = render(
    <AlpzenProvider>
      <ToastProvider>
        <Example />
      </ToastProvider>
    </AlpzenProvider>,
  );
  expect(error).not.toHaveBeenCalled();
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
  });
  expect(violations).toEqual([]);
  error.mockRestore();
});
