import { Button, makeStyles, Spinner, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  row: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: tokens.spacingXXL },
});

const Sizes = () => (
  <div className={useStyles().row}>
    <Spinner size="small" />
    <Spinner />
    <Spinner size="large" />
  </div>
);

const Labels = () => (
  <div className={useStyles().row}>
    <Spinner size="small" label="Saving" />
    <Spinner label="Loading invoices" />
    <Spinner size="large" label="Preparing your workspace" labelPosition="below" />
  </div>
);

const Buttons = () => (
  <div className={useStyles().row}>
    <Button appearance="primary" disabledFocusable icon={<Spinner size="small" color="inherit" />}>
      Saving
    </Button>
    <Button icon={<Spinner size="small" color="inherit" />}>Refreshing</Button>
  </div>
);

const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  args: { label: 'Loading' },
  argTypes: {
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    color: { control: 'select', options: ['brand', 'inherit'] },
    labelPosition: { control: 'select', options: ['after', 'below'] },
    indicator: { control: false },
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Size: Story = { render: () => <Sizes /> };
export const Label: Story = { render: () => <Labels /> };
export const InButton: Story = { render: () => <Buttons /> };
