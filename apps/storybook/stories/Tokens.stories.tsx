import { makeStyles, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: tokens.spacingM,
  },
  item: { display: 'flex', alignItems: 'center', gap: tokens.spacingS },
  swatch: {
    width: '40px',
    height: '40px',
    flexShrink: 0,
    borderRadius: tokens.borderRadiusMedium,
    boxShadow: `inset 0 0 0 1px ${tokens.colorNeutralStroke1}`,
  },
});

const Colors = () => {
  const styles = useStyles();
  return (
    <div className={styles.grid}>
      {Object.entries(tokens)
        .filter(([name]) => name.startsWith('color') && name !== 'colorScheme')
        .map(([name, value]) => (
          <div key={name} className={styles.item}>
            <div className={styles.swatch} style={{ backgroundColor: value }} />
            {name}
          </div>
        ))}
    </div>
  );
};

const meta = { title: 'Theme/Colors', component: Colors } satisfies Meta<typeof Colors>;

export default meta;

export const AllColors: StoryObj<typeof meta> = {};
