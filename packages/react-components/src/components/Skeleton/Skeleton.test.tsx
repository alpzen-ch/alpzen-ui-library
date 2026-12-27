import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { createRef } from 'react';
import { expect, it } from 'vitest';
import { Skeleton, SkeletonItem } from './index.js';

it('is announced once, without its items', async () => {
  const { container } = render(
    <Skeleton aria-label="Loading customers">
      <SkeletonItem shape="circle" />
      <SkeletonItem />
    </Skeleton>,
  );
  expect(screen.getByRole('progressbar')).toHaveAccessibleName('Loading customers');
  for (const item of container.querySelectorAll('.alp-SkeletonItem')) {
    expect(item).toHaveAttribute('aria-hidden', 'true');
  }
  const { violations } = await axe.run(container, { rules: { region: { enabled: false } } });
  expect(violations).toEqual([]);
});

it('has a default name', () => {
  render(<Skeleton />);
  expect(screen.getByRole('progressbar')).toHaveAccessibleName('Loading');
});

it('sets the size and forwards ref, class name and style', () => {
  const ref = createRef<HTMLDivElement>();
  render(
    <SkeletonItem
      ref={ref}
      shape="rectangle"
      width={120}
      height={40}
      className="custom"
      style={{ margin: 4 }}
    />,
  );
  expect(ref.current).toHaveClass('alp-SkeletonItem', 'custom');
  expect(ref.current).toHaveStyle({ width: '120px', height: '40px', margin: '4px' });
});
