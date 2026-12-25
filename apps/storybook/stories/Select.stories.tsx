import { makeStyles, Select, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  stack: { display: 'grid', gap: tokens.spacingM, maxWidth: '320px' },
});

const Stack = ({ children }: { children: React.ReactNode }) => (
  <div className={useStyles().stack}>{children}</div>
);

const meta = {
  title: 'Components/Select',
  component: Select,
  args: {
    'aria-label': 'Currency',
    children: [<option key="chf">CHF</option>, <option key="eur">EUR</option>],
  },
  argTypes: {
    appearance: { control: 'select', options: ['outline', 'filled'] },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    disabled: { control: 'boolean' },
    'aria-invalid': { control: 'boolean' },
    children: { control: false },
    root: { control: false },
    select: { control: false },
    icon: { control: false },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Size: Story = {
  render: () => (
    <Stack>
      <Select aria-label="Small" size="small">
        <option>CHF</option>
        <option>EUR</option>
        <option disabled>USD</option>
      </Select>
      <Select aria-label="Medium" size="medium">
        <option>CHF</option>
        <option>EUR</option>
        <option disabled>USD</option>
      </Select>
      <Select aria-label="Large" size="large">
        <option>CHF</option>
        <option>EUR</option>
        <option disabled>USD</option>
      </Select>
    </Stack>
  ),
};

export const States: Story = {
  render: () => (
    <Stack>
      <Select aria-label="Filled" appearance="filled">
        <option>CHF</option>
        <option>EUR</option>
        <option disabled>USD</option>
      </Select>
      <Select aria-label="Invalid" aria-invalid>
        <option>CHF</option>
        <option>EUR</option>
        <option disabled>USD</option>
      </Select>
      <Select aria-label="Disabled" disabled>
        <option>CHF</option>
        <option>EUR</option>
        <option disabled>USD</option>
      </Select>
    </Stack>
  ),
};
