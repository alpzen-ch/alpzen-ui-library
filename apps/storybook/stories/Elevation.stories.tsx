import { makeStyles, mergeClasses, tokens } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const levels = ['shadow2', 'shadow4', 'shadow8', 'shadow16', 'shadow28', 'shadow64'] as const;

const useStyles = makeStyles({
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: '64px',
    margin: '-24px',
    padding: '64px',
    backgroundColor: tokens.colorNeutralBackground2,
  },
  surface: {
    display: 'grid',
    placeItems: 'center',
    height: '120px',
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: tokens.borderRadiusXLarge,
    cornerShape: tokens.cornerShapeSmooth,
  },
  floating: { backgroundColor: tokens.colorNeutralBackgroundFloating },
});

const Elevation = () => {
  const styles = useStyles();
  return (
    <div className={styles.grid}>
      {levels.map((level) => (
        <div
          key={level}
          className={mergeClasses(
            styles.surface,
            !['shadow2', 'shadow4', 'shadow8'].includes(level) && styles.floating,
          )}
          style={{ boxShadow: tokens[level] }}
        >
          {level}
        </div>
      ))}
    </div>
  );
};

const meta = { title: 'Theme/Elevation', component: Elevation } satisfies Meta<typeof Elevation>;

export default meta;

export const AllLevels: StoryObj<typeof meta> = {};
