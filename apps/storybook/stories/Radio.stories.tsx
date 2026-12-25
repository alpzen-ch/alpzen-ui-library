import { makeStyles, Radio, RadioGroup, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  stack: { display: 'grid', gap: tokens.spacingM, maxWidth: '320px' },
});

const Stack = ({ children }: { children: React.ReactNode }) => (
  <div className={useStyles().stack}>{children}</div>
);

const meta = {
  title: 'Components/Radio',
  component: Radio,
  args: { value: 'a', label: 'Monthly' },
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
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Group: Story = {
  render: () => (
    <Stack>
      <RadioGroup aria-label="Billing" defaultValue="year">
        <Radio value="month" label="Monthly" />
        <Radio value="year" label="Yearly" />
        <Radio value="never" label="Never" disabled />
      </RadioGroup>
    </Stack>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <Stack>
      <RadioGroup aria-label="Billing" defaultValue="month" layout="horizontal">
        <Radio value="month" label="Monthly" />
        <Radio value="year" label="Yearly" />
      </RadioGroup>
    </Stack>
  ),
};

export const States: Story = {
  render: () => (
    <Stack>
      <RadioGroup aria-label="Invalid" aria-invalid>
        <Radio value="a" label="Invalid" />
      </RadioGroup>
      <RadioGroup aria-label="Disabled" disabled defaultValue="a">
        <Radio value="a" label="Disabled, selected" />
        <Radio value="b" label="Disabled" />
      </RadioGroup>
      <Radio value="a" label="Large" size="large" defaultChecked />
    </Stack>
  ),
};
