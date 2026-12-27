import {
  Button,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  DialogTrigger,
  makeStyles,
  Spinner,
  Toast,
  ToastProvider,
  tokens,
  useToastController,
} from '@alpzen/react-components';
import type { ToastPosition } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

const useStyles = makeStyles({
  row: { display: 'flex', flexWrap: 'wrap', gap: tokens.spacingS },
  stack: { display: 'grid', gap: tokens.spacingM },
});

const noop = () => {};

const Intents = () => (
  <div className={useStyles().stack}>
    <Toast title="A new version is available" onDismiss={noop} />
    <Toast intent="success" title="Invoice sent" body="Nordwand AG gets it by email." />
    <Toast
      intent="warning"
      title="Your trial ends in 3 days"
      action={<Button size="small">Upgrade</Button>}
      onDismiss={noop}
    />
    <Toast
      intent="error"
      title="The invoice could not be sent"
      body="Check the email address of the customer and try again."
      action={<Button size="small">Retry</Button>}
      onDismiss={noop}
    />
    <Toast icon={<Spinner size="small" />} title="Exporting 24 invoices" />
  </div>
);

const Triggers = () => {
  const { showToast, dismissAllToasts } = useToastController();
  const save = () => {
    const id = showToast({
      title: 'Saving changes',
      icon: <Spinner size="small" />,
      timeout: 0,
    });
    setTimeout(() => showToast({ id, intent: 'success', title: 'Changes saved' }), 1500);
  };
  return (
    <div className={useStyles().row}>
      <Button onClick={() => showToast({ intent: 'success', title: 'Invoice sent' })}>Send</Button>
      <Button
        onClick={() =>
          showToast({
            title: 'Invoice deleted',
            action: (
              <Button size="small" onClick={() => showToast({ title: 'Invoice restored' })}>
                Undo
              </Button>
            ),
          })
        }
      >
        Delete
      </Button>
      <Button onClick={save}>Save</Button>
      <Button onClick={() => showToast({ intent: 'error', title: 'No connection' })}>Fail</Button>
      <Button appearance="subtle" onClick={dismissAllToasts}>
        Dismiss all
      </Button>
    </div>
  );
};

const positions = ['top-start', 'top', 'top-end', 'bottom-start', 'bottom', 'bottom-end'] as const;

const PositionButtons = ({ onSelect }: { onSelect: (position: ToastPosition) => void }) => {
  const { showToast } = useToastController();
  return (
    <div className={useStyles().row}>
      {positions.map((position) => (
        <Button
          key={position}
          onClick={() => {
            onSelect(position);
            showToast({ title: `Shown at ${position}` });
          }}
        >
          {position}
        </Button>
      ))}
    </div>
  );
};

const Positions = () => {
  const [position, setPosition] = useState<ToastPosition>('bottom-end');
  return (
    <ToastProvider position={position}>
      <PositionButtons onSelect={setPosition} />
    </ToastProvider>
  );
};

const DialogWithToast = () => {
  const { showToast } = useToastController();
  return (
    <Dialog>
      <DialogTrigger>
        <Button>Share project</Button>
      </DialogTrigger>
      <DialogSurface>
        <DialogBody>
          <DialogTitle>Share project</DialogTitle>
          <DialogContent>Everyone with the link can view the project.</DialogContent>
          <DialogActions>
            <Button onClick={() => showToast({ title: 'Link copied', timeout: 0 })}>
              Copy link
            </Button>
            <DialogTrigger>
              <Button appearance="primary">Done</Button>
            </DialogTrigger>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
};

const meta = {
  title: 'Components/Toast',
  component: Toast,
  args: { title: 'Invoice sent' },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <ToastProvider>
      <Triggers />
    </ToastProvider>
  ),
};
export const Intent: Story = { render: () => <Intents /> };
export const Position: Story = { render: () => <Positions /> };
export const WithDialog: Story = {
  render: () => (
    <ToastProvider>
      <DialogWithToast />
    </ToastProvider>
  ),
};
