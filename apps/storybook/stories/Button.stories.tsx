import { Button, makeStyles, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const AddIcon = () => (
  <svg width="1em" height="1em" viewBox="0 0 20 20" fill="none" stroke="currentColor">
    <path d="M10 4v12M4 10h12" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const useStyles = makeStyles({
  row: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: tokens.spacingM },
});

const Row = ({ children }: { children: React.ReactNode }) => (
  <div className={useStyles().row}>{children}</div>
);

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Button' },
  argTypes: {
    appearance: {
      control: 'select',
      options: ['secondary', 'primary', 'outline', 'subtle', 'transparent'],
    },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    shape: { control: 'select', options: ['rounded', 'circular', 'square'] },
    iconPosition: { control: 'select', options: ['before', 'after'] },
    disabled: { control: 'boolean' },
    disabledFocusable: { control: 'boolean' },
    icon: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Appearance: Story = {
  render: () => (
    <Row>
      <Button>Secondary</Button>
      <Button appearance="primary">Primary</Button>
      <Button appearance="outline">Outline</Button>
      <Button appearance="subtle">Subtle</Button>
      <Button appearance="transparent">Transparent</Button>
    </Row>
  ),
};

export const Size: Story = {
  render: () => (
    <Row>
      <Button size="small" icon={<AddIcon />}>
        Small
      </Button>
      <Button icon={<AddIcon />}>Medium</Button>
      <Button size="large" icon={<AddIcon />}>
        Large
      </Button>
    </Row>
  ),
};

export const Shape: Story = {
  render: () => (
    <Row>
      <Button>Rounded</Button>
      <Button shape="circular">Circular</Button>
      <Button shape="square">Square</Button>
    </Row>
  ),
};

export const Icon: Story = {
  render: () => (
    <Row>
      <Button appearance="primary" icon={<AddIcon />}>
        Before
      </Button>
      <Button icon={<AddIcon />} iconPosition="after">
        After
      </Button>
      <Button icon={<AddIcon />} aria-label="Add" />
    </Row>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Row>
      <Button disabled>Disabled</Button>
      <Button disabledFocusable>Disabled, focusable</Button>
      <Button appearance="primary" disabled>
        Primary
      </Button>
      <Button appearance="outline" disabled>
        Outline
      </Button>
      <Button appearance="subtle" disabled>
        Subtle
      </Button>
    </Row>
  ),
};

export const AsLink: Story = {
  render: () => (
    <Button as="a" href="https://github.com/alpzen-ch/alpzen-ui-library">
      GitHub
    </Button>
  ),
};
