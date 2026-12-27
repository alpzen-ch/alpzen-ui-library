import { makeStyles, ProgressBar, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  stack: { display: 'grid', gap: tokens.spacingXL, maxWidth: '360px' },
  labeled: { display: 'grid', gap: tokens.spacingS },
});

const Examples = () => {
  const styles = useStyles();
  return (
    <div className={styles.stack}>
      <div className={styles.labeled}>
        <span id="upload">Uploading 12 of 30 files</span>
        <ProgressBar aria-labelledby="upload" value={12} max={30} />
      </div>
      <ProgressBar aria-label="Storage" value={0.6} thickness="large" />
      <ProgressBar aria-label="Upload finished" value={1} color="success" />
      <ProgressBar aria-label="Storage almost full" value={0.85} color="warning" />
      <ProgressBar aria-label="Storage full" value={0.97} color="danger" />
      <ProgressBar aria-label="Connecting" />
    </div>
  );
};

const meta = {
  title: 'Components/ProgressBar',
  component: ProgressBar,
  render: () => <Examples />,
} satisfies Meta<typeof ProgressBar>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
