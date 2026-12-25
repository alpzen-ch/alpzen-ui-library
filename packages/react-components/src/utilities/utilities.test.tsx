import { act, render, renderHook, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { renderSlot, slot, useControllableState, useMergedRefs } from './index.js';

describe('slot', () => {
  const span = { elementType: 'span' } as const;

  it('omits optional slots without a value', () => {
    expect(slot.optional(undefined, span)).toBeUndefined();
    expect(slot.optional(null, { ...span, renderByDefault: true })).toBeUndefined();
    expect(slot.optional(false, span)).toBeUndefined();
    expect(slot.optional(undefined, { ...span, renderByDefault: true })).toBeDefined();
  });

  it('accepts the number 0 as content', () => {
    const { container } = render(renderSlot(slot.optional(0, span)));
    expect(container.innerHTML).toBe('<span>0</span>');
  });

  it('merges a props object over the defaults and supports `as`', () => {
    const resolved = slot.always(
      { as: 'em', title: 'mine', children: 'Hi' },
      { ...span, defaultProps: { title: 'default', id: 'a' } },
    );
    const { container } = render(renderSlot(resolved));
    expect(container.innerHTML).toBe('<em title="mine" id="a">Hi</em>');
  });

  it('supports a render function', () => {
    const children = vi.fn((Component, props) => (
      <b>
        <Component {...props} />
      </b>
    ));
    const { container } = render(renderSlot(slot.optional({ id: 'x', children }, span), 'inner'));
    expect(container.innerHTML).toBe('<b><span id="x">inner</span></b>');
  });
});

describe('useControllableState', () => {
  it('keeps uncontrolled state', () => {
    const { result } = renderHook(() =>
      useControllableState({ value: undefined, defaultValue: 'a' }),
    );
    act(() => result.current[1]('b'));
    expect(result.current[0]).toBe('b');
  });

  it('follows the controlled value', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useControllableState({ value, defaultValue: 'x' }),
      { initialProps: { value: 'a' } },
    );
    act(() => result.current[1]('b'));
    expect(result.current[0]).toBe('a');
    rerender({ value: 'c' });
    expect(result.current[0]).toBe('c');
  });
});

describe('useMergedRefs', () => {
  it('sets and clears every ref and runs ref cleanups', () => {
    const objectRef = createRef<HTMLDivElement>();
    const plain = vi.fn();
    const cleanup = vi.fn();
    const withCleanup = vi.fn(() => cleanup);
    const Test = () => (
      <div data-testid="el" ref={useMergedRefs(objectRef, plain, withCleanup, undefined)} />
    );

    const { rerender, unmount } = render(<Test />);
    const element = screen.getByTestId('el');
    rerender(<Test />);
    expect(objectRef.current).toBe(element);
    expect(plain.mock.calls).toEqual([[element]]);

    unmount();
    expect(objectRef.current).toBeNull();
    expect(plain).toHaveBeenLastCalledWith(null);
    expect(withCleanup).toHaveBeenCalledTimes(1);
    expect(cleanup).toHaveBeenCalledTimes(1);
  });
});
