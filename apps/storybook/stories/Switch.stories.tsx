import { makeStyles, Switch, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  stack: { display: 'grid', gap: tokens.spacingM, maxWidth: '320px' },
});

const Stack = ({ children }: { children: React.ReactNode }) => (
  <div className={useStyles().stack}>{children}</div>
);

const meta = {
  title: 'Components/Switch',
  component: Switch,
  args: { label: 'Email notifications' },
  argTypes: {
    labelPosition: { control: 'select', options: ['before', 'after'] },
    size: { control: 'select', options: ['medium', 'large'] },
    disabled: { control: 'boolean' },
    'aria-invalid': { control: 'boolean' },
    label: { control: 'text' },
    root: { control: false },
    input: { control: false },
    indicator: { control: false },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <Stack>
      <Switch label="Off" />
      <Switch label="On" defaultChecked />
      <Switch label="Invalid" aria-invalid />
      <Switch label="Disabled" disabled />
      <Switch label="Disabled, on" disabled defaultChecked />
    </Stack>
  ),
};

export const Layout: Story = {
  render: () => (
    <Stack>
      <Switch label="Large" size="large" defaultChecked />
      <Switch label="Label before" labelPosition="before" defaultChecked />
    </Stack>
  ),
};
