import { makeStyles, tokens, typography } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const levels = [
  ['elevationSunken', 'Tracks and nested areas', tokens.colorNeutralBackgroundNested],
  ['elevationFlat', 'Buttons and page areas', tokens.colorNeutralBackground1],
  ['elevationCard', 'Cards', tokens.colorNeutralBackground1],
  ['elevationControl', 'Selected segment, switch thumb', tokens.colorNeutralBackgroundControl],
  ['elevationRaised', 'Hovered or open cards', tokens.colorNeutralBackground1],
  ['elevationDropdown', 'Menus and tooltips', tokens.colorNeutralBackgroundFloating],
  ['elevationPopover', 'Popovers', tokens.colorNeutralBackgroundFloating],
  ['elevationDialog', 'Dialogs', tokens.colorNeutralBackgroundFloating],
] as const;

const useStyles = makeStyles({
  page: {
    display: 'grid',
    gap: tokens.spacingXXXL,
    boxSizing: 'border-box',
    minHeight: '100vh',
    alignContent: 'start',
    margin: '-24px',
    padding: tokens.spacingXXXL,
    backgroundColor: tokens.colorNeutralBackground2,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '48px',
  },
  surface: {
    display: 'grid',
    alignContent: 'center',
    justifyItems: 'center',
    gap: tokens.spacingXS,
    height: '120px',
    textAlign: 'center',
    borderRadius: tokens.borderRadiusLarge,
    cornerShape: tokens.cornerShapeSmooth,
  },
  name: typography.label,
  use: { ...typography.caption, color: tokens.colorNeutralForeground3 },
});

const Elevation = () => {
  const styles = useStyles();
  return (
    <div className={styles.page}>
      <div className={styles.grid}>
        {levels.map(([level, use, backgroundColor]) => (
          <div
            key={level}
            className={styles.surface}
            style={{
              backgroundColor,
              boxShadow: tokens[level],
              backgroundImage:
                backgroundColor === tokens.colorNeutralBackgroundFloating
                  ? tokens.gradientFloating
                  : undefined,
            }}
          >
            <span className={styles.name}>{level.replace('elevation', '')}</span>
            <span className={styles.use}>{use}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/** One light in front of and slightly above the screen. The higher, the wider the shadow. */
const meta = { title: 'Theme/Elevation', component: Elevation } satisfies Meta<typeof Elevation>;

export default meta;

export const AllLevels: StoryObj<typeof meta> = {};
