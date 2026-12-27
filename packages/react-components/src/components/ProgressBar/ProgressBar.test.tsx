import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { ProgressBar, progressBarClassNames } from './index.js';

const bar = () => document.querySelector(`.${progressBarClassNames.bar}`);

it('exposes its value and keeps it between 0 and max', () => {
  const { rerender } = render(<ProgressBar aria-label="Upload" value={30} max={120} />);
  const progress = screen.getByRole('progressbar', { name: 'Upload' });
  expect(progress).toHaveAttribute('aria-valuenow', '30');
  expect(progress).toHaveAttribute('aria-valuemax', '120');
  expect(bar()).toHaveStyle({ width: '25%' });
  rerender(<ProgressBar aria-label="Upload" value={500} max={120} />);
  expect(progress).toHaveAttribute('aria-valuenow', '120');
  expect(bar()).toHaveStyle({ width: '100%' });
});

it('has no value while the progress is unknown', () => {
  render(<ProgressBar />);
  expect(screen.getByRole('progressbar', { name: 'Loading' })).not.toHaveAttribute('aria-valuenow');
});
