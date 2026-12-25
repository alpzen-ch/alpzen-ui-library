import { Badge, makeStyles, tokens } from '@alpzen/react-components';
import type { BadgeProps } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  stack: { display: 'grid', gap: tokens.spacingM },
  row: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: tokens.spacingS },
});

const colors = ['neutral', 'brand', 'success', 'warning', 'danger'] as const;

const Colors = ({ appearance }: Pick<BadgeProps, 'appearance'>) => (
  <div className={useStyles().row}>
    {colors.map((color) => (
      <Badge key={color} appearance={appearance} color={color}>
        {color}
      </Badge>
    ))}
  </div>
);

const Appearances = () => (
  <div className={useStyles().stack}>
    <Colors appearance="tint" />
    <Colors appearance="filled" />
    <Colors appearance="outline" />
  </div>
);

const Sizes = () => (
  <div className={useStyles().row}>
    <Badge size="small">Small</Badge>
    <Badge>Medium</Badge>
    <Badge size="large">Large</Badge>
    <Badge shape="rounded">Rounded</Badge>
  </div>
);

const meta = {
  title: 'Components/Badge',
  component: Badge,
  args: { children: 'Badge' },
  argTypes: {
    appearance: { control: 'select', options: ['tint', 'filled', 'outline'] },
    color: { control: 'select', options: colors },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    shape: { control: 'select', options: ['circular', 'rounded'] },
    icon: { control: false },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Appearance: Story = { render: () => <Appearances /> };
export const Size: Story = { render: () => <Sizes /> };
