import { Checkbox, makeStyles, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  stack: { display: 'grid', gap: tokens.spacingM, maxWidth: '320px' },
});

const Stack = ({ children }: { children: React.ReactNode }) => (
  <div className={useStyles().stack}>{children}</div>
);

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  args: { label: 'Send a copy to me' },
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
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <Stack>
      <Checkbox label="Unchecked" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="Mixed" defaultChecked="mixed" />
      <Checkbox label="Invalid" aria-invalid />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled, checked" disabled defaultChecked />
    </Stack>
  ),
};

export const Layout: Story = {
  render: () => (
    <Stack>
      <Checkbox label="Large" size="large" defaultChecked />
      <Checkbox label="Label before" labelPosition="before" defaultChecked />
      <Checkbox label="A long label breaks into several lines, and the box stays next to the first one" />
    </Stack>
  ),
};
