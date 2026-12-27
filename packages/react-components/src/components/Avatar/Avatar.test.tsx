import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Avatar } from './index.js';
import { getInitials } from './useAvatar.js';

it.each([
  ['Anna Keller', 'AK'],
  ['Anna Maria von Keller', 'AK'],
  ['Nordwand', 'N'],
  ['élodie Zürcher (Extern)', 'ÉZ'],
  ['Müller & Söhne -', 'MS'],
  ['  ', ''],
])('makes initials of "%s"', (name, initials) => {
  expect(getInitials(name)).toBe(initials);
});

it('is an image with the name', () => {
  render(<Avatar name="Anna Keller" image={{ src: '/anna.jpg' }} />);
  const avatar = screen.getByRole('img', { name: 'Anna Keller' });
  expect(avatar).toHaveTextContent('AK');
  expect(avatar.querySelector('img')).toHaveAttribute('alt', '');
});

it('is hidden from screen readers without a name', () => {
  const { container } = render(<Avatar initials="?" />);
  expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  expect(container).toHaveTextContent('?');
});
