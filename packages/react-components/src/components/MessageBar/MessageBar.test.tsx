import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { MessageBar } from './index.js';

it('is an alert for errors and a status otherwise', () => {
  render(
    <>
      <MessageBar title="Trial ends soon">3 days left</MessageBar>
      <MessageBar intent="error">Payment failed</MessageBar>
    </>,
  );
  expect(screen.getByRole('status')).toHaveTextContent('Trial ends soon3 days left');
  expect(screen.getByRole('alert')).toHaveTextContent('Payment failed');
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

it('can be dismissed', async () => {
  const onDismiss = vi.fn();
  render(
    <MessageBar onDismiss={onDismiss} dismissLabel="Close">
      Hello
    </MessageBar>,
  );
  await userEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(onDismiss).toHaveBeenCalledTimes(1);
});
