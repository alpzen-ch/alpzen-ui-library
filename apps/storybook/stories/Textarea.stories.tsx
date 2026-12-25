import { makeStyles, Textarea, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  stack: { display: 'grid', gap: tokens.spacingM, maxWidth: '320px' },
});

const Stack = ({ children }: { children: React.ReactNode }) => (
  <div className={useStyles().stack}>{children}</div>
);

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  args: { 'aria-label': 'Notes', placeholder: 'Your notes' },
  argTypes: {
    appearance: { control: 'select', options: ['outline', 'filled'] },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    resize: { control: 'select', options: ['none', 'horizontal', 'vertical', 'both'] },
    disabled: { control: 'boolean' },
    'aria-invalid': { control: 'boolean' },
    root: { control: false },
    textarea: { control: false },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Size: Story = {
  render: () => (
    <Stack>
      <Textarea aria-label="Small" placeholder="Small" size="small" />
      <Textarea aria-label="Medium" placeholder="Medium" />
      <Textarea aria-label="Large" placeholder="Large" size="large" />
    </Stack>
  ),
};

export const States: Story = {
  render: () => (
    <Stack>
      <Textarea aria-label="Filled" placeholder="Filled" appearance="filled" />
      <Textarea aria-label="Invalid" aria-invalid defaultValue="Too short" />
      <Textarea aria-label="Disabled" disabled defaultValue="Disabled" />
    </Stack>
  ),
};
