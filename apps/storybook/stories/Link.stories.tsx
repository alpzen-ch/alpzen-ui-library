import { Link, makeStyles, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({ stack: { display: 'grid', gap: tokens.spacingM } });

const Examples = () => (
  <div className={useStyles().stack}>
    <div>
      Read the <Link href="#terms">terms</Link> before you continue, or{' '}
      <Link as="button">show a summary</Link>.
    </div>
    <div>
      <Link href="#privacy" appearance="subtle">
        Privacy
      </Link>
    </div>
    <div>
      <Link href="#imprint" underline="hover">
        Imprint
      </Link>
    </div>
  </div>
);

const meta = {
  title: 'Components/Link',
  component: Link,
  render: () => <Examples />,
} satisfies Meta<typeof Link>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
