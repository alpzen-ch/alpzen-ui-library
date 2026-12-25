import { Button, Card, CardFooter, CardHeader, makeStyles, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: tokens.spacingXL,
    margin: '-24px',
    padding: tokens.spacingXXXL,
    backgroundColor: tokens.colorNeutralBackground2,
  },
});

const Grid = ({ children }: { children: React.ReactNode }) => (
  <div className={useStyles().grid}>{children}</div>
);

const meta = {
  title: 'Components/Card',
  component: Card,
  decorators: [
    (Story) => (
      <Grid>
        <Story />
      </Grid>
    ),
  ],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Card>
      <CardHeader
        header={{ as: 'h2', children: 'Team plan' }}
        description="12 of 20 seats used"
        action={<Button size="small">Manage</Button>}
      />
      <div>Your plan renews on 1 January.</div>
      <CardFooter>
        <Button appearance="primary">Upgrade</Button>
        <Button appearance="subtle">Compare plans</Button>
      </CardFooter>
    </Card>
  ),
};

export const Appearance: Story = {
  render: () => (
    <>
      <Card>Filled</Card>
      <Card appearance="outline">Outline</Card>
      <Card appearance="sunken">Sunken</Card>
      <Card appearance="subtle">Subtle</Card>
    </>
  ),
};

export const Size: Story = {
  render: () => (
    <>
      <Card size="small">Small</Card>
      <Card>Medium</Card>
      <Card size="large">Large</Card>
    </>
  ),
};

export const AsLink: Story = {
  render: () => (
    <Card as="a" href="https://github.com/alpzen-ch/alpzen-ui-library">
      <CardHeader header="Open repository" description="The whole card is a link" />
    </Card>
  ),
};
