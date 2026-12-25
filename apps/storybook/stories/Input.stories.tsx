import { Input, makeStyles, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  stack: { display: 'grid', gap: tokens.spacingM, maxWidth: '320px' },
});

const Stack = ({ children }: { children: React.ReactNode }) => (
  <div className={useStyles().stack}>{children}</div>
);

const meta = {
  title: 'Components/Input',
  component: Input,
  args: { 'aria-label': 'Name', placeholder: 'Your name' },
  argTypes: {
    appearance: { control: 'select', options: ['outline', 'filled'] },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    disabled: { control: 'boolean' },
    'aria-invalid': { control: 'boolean' },
    contentBefore: { control: 'text' },
    contentAfter: { control: 'text' },
    root: { control: false },
    input: { control: false },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Appearance: Story = {
  render: () => (
    <Stack>
      <Input aria-label="Outline" placeholder="Outline" />
      <Input aria-label="Filled" placeholder="Filled" appearance="filled" />
    </Stack>
  ),
};

export const Size: Story = {
  render: () => (
    <Stack>
      <Input aria-label="Small" placeholder="Small" size="small" />
      <Input aria-label="Medium" placeholder="Medium" />
      <Input aria-label="Large" placeholder="Large" size="large" />
    </Stack>
  ),
};

export const Content: Story = {
  render: () => (
    <Stack>
      <Input aria-label="Website" contentBefore="https://" defaultValue="alpzen.ch" />
      <Input aria-label="Amount" contentAfter="CHF" defaultValue="1200" type="number" />
    </Stack>
  ),
};

export const States: Story = {
  render: () => (
    <Stack>
      <Input aria-label="Invalid email" aria-invalid defaultValue="name@" />
      <Input aria-label="Disabled" disabled defaultValue="Disabled" />
      <Input aria-label="Read-only" readOnly defaultValue="Read-only" />
    </Stack>
  ),
};
