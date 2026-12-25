import { Field, Input, makeStyles, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  stack: { display: 'grid', gap: tokens.spacingM, maxWidth: '320px' },
});

const Stack = ({ children }: { children: React.ReactNode }) => (
  <div className={useStyles().stack}>{children}</div>
);

const meta = {
  title: 'Components/Field',
  component: Field,
  args: { label: 'Company', hint: 'As in the commercial register', children: <Input /> },
  argTypes: {
    orientation: { control: 'select', options: ['vertical', 'horizontal'] },
    validationState: { control: 'select', options: ['none', 'error', 'warning', 'success'] },
    required: { control: 'boolean' },
    label: { control: 'text' },
    hint: { control: 'text' },
    validationMessage: { control: 'text' },
    children: { control: false },
    validationIcon: { control: false },
  },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Validation: Story = {
  render: () => (
    <Stack>
      <Field
        label="Email"
        required
        validationMessage="Enter a valid address, such as name@example.com"
      >
        <Input type="email" defaultValue="name@" />
      </Field>
      <Field label="Domain" validationState="success" validationMessage="Available">
        <Input defaultValue="alpzen.ch" />
      </Field>
      <Field label="Password" validationState="warning" validationMessage="Easy to guess">
        <Input type="password" defaultValue="alpzen" />
      </Field>
    </Stack>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <Stack>
      <Field label="Company" orientation="horizontal" hint="Shown on invoices">
        <Input />
      </Field>
      <Field label="VAT number" orientation="horizontal">
        <Input />
      </Field>
    </Stack>
  ),
};
