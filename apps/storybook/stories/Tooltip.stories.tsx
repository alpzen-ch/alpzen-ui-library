import { Button, makeStyles, tokens, Tooltip } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const Icon = ({ path }: { path: string }) => (
  <svg width="1em" height="1em" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden>
    <path d={path} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const useStyles = makeStyles({
  row: { display: 'flex', flexWrap: 'wrap', gap: tokens.spacingM, padding: '64px' },
});

const Row = ({ children }: { children: React.ReactNode }) => (
  <div className={useStyles().row}>{children}</div>
);

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  args: {
    content: 'Creates an empty invoice',
    relationship: 'description',
    children: <Button>New invoice</Button>,
  },
  argTypes: {
    content: { control: 'text' },
    relationship: { control: 'select', options: ['label', 'description', 'inaccessible'] },
    positioning: {
      control: 'select',
      options: [
        'above',
        'above-start',
        'above-end',
        'below',
        'below-start',
        'below-end',
        'before',
        'after',
      ],
    },
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <Row>
        <Story />
      </Row>
    ),
  ],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** An icon button has no visible text, so the tooltip is its label. */
export const Label: Story = {
  args: {
    content: 'Close',
    relationship: 'label',
    children: <Button appearance="subtle" icon={<Icon path="M5 5l10 10M15 5 5 15" />} />,
  },
};

export const Positioning: Story = {
  render: () => (
    <>
      {(['above', 'below', 'before', 'after'] as const).map((positioning) => (
        <Tooltip
          key={positioning}
          content={`Shown ${positioning}`}
          relationship="description"
          positioning={positioning}
        >
          <Button>{positioning}</Button>
        </Tooltip>
      ))}
    </>
  ),
};

export const Visible: Story = {
  args: {
    visible: true,
    positioning: 'below-start',
    content: 'A longer explanation breaks into several lines, so that it stays easy to read',
  },
};
