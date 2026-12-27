import { Button, Divider, makeStyles, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  stack: { display: 'grid', gap: tokens.spacingXL, maxWidth: '360px' },
  row: { display: 'flex', gap: tokens.spacingM },
});

const Variants = () => {
  const styles = useStyles();
  return (
    <div className={styles.stack}>
      <Divider />
      <Divider>or</Divider>
      <Divider alignContent="start">Today</Divider>
      <Divider alignContent="end">Older</Divider>
      <div className={styles.row}>
        <Button appearance="subtle">Undo</Button>
        <Divider vertical />
        <Button appearance="subtle">Copy</Button>
        <Divider vertical />
        <Button appearance="subtle">Paste</Button>
      </div>
    </div>
  );
};

const meta = {
  title: 'Components/Divider',
  component: Divider,
  render: () => <Variants />,
} satisfies Meta<typeof Divider>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
