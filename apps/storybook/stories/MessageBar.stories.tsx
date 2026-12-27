import { Button, Link, makeStyles, MessageBar, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

const useStyles = makeStyles({ stack: { display: 'grid', gap: tokens.spacingM } });

const noop = () => {};

const Intents = () => (
  <div className={useStyles().stack}>
    <MessageBar onDismiss={noop}>
      You are viewing sample data. <Link href="#import">Import your own</Link>
    </MessageBar>
    <MessageBar intent="success" title="Your domain is connected">
      It can take an hour until everyone sees it.
    </MessageBar>
    <MessageBar
      intent="warning"
      title="Your trial ends in 3 days"
      actions={
        <Button size="small" appearance="outline">
          Choose a plan
        </Button>
      }
      onDismiss={noop}
    >
      After that, your projects can only be viewed.
    </MessageBar>
    <MessageBar
      intent="error"
      title="The last payment failed"
      actions={
        <Button size="small" appearance="outline">
          Update card
        </Button>
      }
    >
      We try it again tomorrow.
    </MessageBar>
  </div>
);

const Dismissable = () => {
  const [open, setOpen] = useState(true);
  return open ? (
    <MessageBar title="New: dark theme" onDismiss={() => setOpen(false)}>
      Turn it on in the settings.
    </MessageBar>
  ) : (
    <Button onClick={() => setOpen(true)}>Show the message again</Button>
  );
};

const meta = {
  title: 'Components/MessageBar',
  component: MessageBar,
} satisfies Meta<typeof MessageBar>;

export default meta;
type Story = StoryObj;

export const Default: Story = { render: () => <Dismissable /> };
export const Intent: Story = { render: () => <Intents /> };
