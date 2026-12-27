import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { createRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Button, Dialog, DialogSurface } from '../../index.js';
import { Toast, ToastProvider, useToastController } from './index.js';
import type { ToastController, ToastProviderProps } from './index.js';

const setup = (props: Partial<ToastProviderProps> = {}) => {
  const result = {} as { controller: ToastController };
  const Child = () => {
    const controller = useToastController();
    return <button onClick={() => Object.assign(result, { controller })}>Page</button>;
  };
  render(
    <ToastProvider {...props}>
      <Child />
    </ToastProvider>,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Page' }));
  return {
    show: (options: Parameters<ToastController['showToast']>[0]) =>
      act(() => {
        result.controller.showToast(options);
      }),
    controller: result.controller,
  };
};

describe('Toast', () => {
  it('has no accessibility violations and forwards ref and class name', async () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <Toast ref={ref} className="custom" title="Saved" body="All good" onDismiss={() => {}} />,
    );
    expect(ref.current).toHaveClass('alp-Toast', 'custom');
    const { violations } = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
    });
    expect(violations).toEqual([]);
  });

  it('dismisses with the button and the action, unless the handler prevents it', async () => {
    const onDismiss = vi.fn();
    render(
      <Toast
        title="Deleted"
        onDismiss={onDismiss}
        action={[
          <Button key="undo">Undo</Button>,
          <Button key="keep" onClick={(event) => event.preventDefault()}>
            Keep
          </Button>,
        ]}
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Keep' }));
    expect(onDismiss).toHaveBeenCalledTimes(0);
    await userEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
    await userEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
    expect(onDismiss).toHaveBeenCalledTimes(2);
  });

  it('has no dismiss button when it cannot be dismissed', () => {
    render(<Toast title="Saved" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});

describe('ToastProvider', () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());
  const wait = (time: number) => act(() => vi.advanceTimersByTime(time));

  it('has its live region from the start and adds the toasts to it', () => {
    const { show } = setup({ label: 'Messages', dismissLabel: 'Close' });
    const region = screen.getByRole('region', { name: 'Messages' });
    expect(region).toHaveAttribute('aria-live', 'polite');
    show({ title: 'Saved' });
    expect(region).toHaveTextContent('Saved');
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
  });

  it('removes a toast after its time, but keeps errors and actions', () => {
    const { show } = setup();
    show({ title: 'Saved' });
    show({ title: 'Failed', intent: 'error' });
    show({ title: 'Deleted', action: <Button>Undo</Button> });
    wait(4900);
    expect(screen.getByText('Saved')).toBeInTheDocument();
    wait(200);
    expect(screen.queryByText('Saved')).not.toBeInTheDocument();
    wait(60_000);
    expect(screen.getByText('Failed')).toBeInTheDocument();
    expect(screen.getByText('Deleted')).toBeInTheDocument();
  });

  it('pauses under the pointer and continues with the remaining time', () => {
    const { show } = setup();
    show({ title: 'Saved' });
    wait(4000);
    fireEvent.pointerMove(screen.getByText('Saved'));
    wait(10_000);
    expect(screen.getByText('Saved')).toBeInTheDocument();
    fireEvent.pointerOut(screen.getByText('Saved'), { relatedTarget: document.body });
    wait(900);
    expect(screen.getByText('Saved')).toBeInTheDocument();
    wait(200);
    expect(screen.queryByText('Saved')).not.toBeInTheDocument();
  });

  it('continues with the others when the toast under the pointer is dismissed', () => {
    const { show } = setup();
    show({ title: 'First' });
    show({ title: 'Second' });
    fireEvent.pointerMove(screen.getByText('First'));
    fireEvent.click(screen.getAllByRole('button', { name: 'Dismiss' })[0]!);
    wait(5100);
    expect(screen.queryByText('Second')).not.toBeInTheDocument();
  });

  it('replaces a toast with the same id and starts its time again', () => {
    const { show } = setup();
    show({ id: 'save', title: 'Saving', timeout: 0 });
    wait(10_000);
    show({ id: 'save', title: 'Saved', intent: 'success' });
    expect(screen.queryByText('Saving')).not.toBeInTheDocument();
    wait(4900);
    expect(screen.getByText('Saved')).toBeInTheDocument();
    wait(200);
    expect(screen.queryByText('Saved')).not.toBeInTheDocument();
  });

  it('shows the newest toasts and brings the others back', () => {
    const { show, controller } = setup({ limit: 1 });
    show({ title: 'First', timeout: 0 });
    show({ id: 'second', title: 'Second', timeout: 0 });
    expect(screen.queryByText('First')).not.toBeInTheDocument();
    act(() => controller.dismissToast('second'));
    expect(screen.getByText('First')).toBeInTheDocument();
    act(() => controller.dismissAllToasts());
    expect(screen.queryByText('First')).not.toBeInTheDocument();
  });

  it('moves the focus to the next toast, then back to the page', () => {
    const { show } = setup();
    show({ title: 'First' });
    show({ title: 'Second' });
    const page = screen.getByRole('button', { name: 'Page' });
    act(() => page.focus());
    act(() => screen.getAllByRole('button', { name: 'Dismiss' })[0]!.focus());
    wait(10_000);
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    expect(screen.queryByText('First')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dismiss' })).toHaveFocus();
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    expect(page).toHaveFocus();
  });

  it('moves into an open dialog and back', () => {
    const Page = ({ open }: { open: boolean }) => (
      <ToastProvider>
        <Dialog open={open}>
          <DialogSurface aria-label="Window" />
        </Dialog>
      </ToastProvider>
    );
    const { rerender } = render(<Page open={false} />);
    const region = () => screen.getByRole('region');
    expect(region().closest('dialog')).toBeNull();
    rerender(<Page open />);
    expect(region().closest('dialog')).toBe(screen.getByRole('dialog'));
    rerender(<Page open={false} />);
    expect(region().closest('dialog')).toBeNull();
  });

  it('explains a missing provider', () => {
    const Child = () => {
      useToastController();
      return null;
    };
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Child />)).toThrow('ToastProvider');
    vi.restoreAllMocks();
  });
});
