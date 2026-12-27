import { Avatar, makeStyles, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  row: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: tokens.spacingM },
  person: { display: 'flex', alignItems: 'center', gap: tokens.spacingS },
});

// Drawn here, so that the story needs no network.
const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#a9d3f7"/><path d="M0 40 14 16l8 12 6-8 12 20z" fill="#0e5fa6"/><circle cx="29" cy="11" r="4" fill="#fff"/></svg>',
)}`;

const sizes = ['small', 'medium', 'large', 'extra-large'] as const;

const Sizes = () => (
  <div className={useStyles().row}>
    {sizes.map((size) => (
      <Avatar key={size} size={size} name="Anna Keller" />
    ))}
    {sizes.map((size) => (
      <Avatar key={size} size={size} name="Gipfel Studio" image={{ src: picture }} />
    ))}
  </div>
);

const Variants = () => (
  <div className={useStyles().row}>
    <Avatar size="large" name="Anna Keller" />
    <Avatar size="large" name="Anna Keller" color="brand" />
    <Avatar size="large" name="Nordwand AG" shape="rounded" />
    <Avatar size="large" name="Nordwand AG" shape="rounded" color="brand" />
  </div>
);

const NextToName = () => (
  <div className={useStyles().person}>
    <Avatar initials="AK" />
    Anna Keller
  </div>
);

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  args: { name: 'Anna Keller' },
  argTypes: {
    size: { control: 'select', options: sizes },
    shape: { control: 'select', options: ['circular', 'rounded'] },
    color: { control: 'select', options: ['neutral', 'brand'] },
    image: { control: false },
    initials: { control: false },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Size: Story = { render: () => <Sizes /> };
export const Variant: Story = { render: () => <Variants /> };
/** Next to the visible name, the avatar has no `name`, so that it is not read twice. */
export const WithVisibleName: Story = { render: () => <NextToName /> };
