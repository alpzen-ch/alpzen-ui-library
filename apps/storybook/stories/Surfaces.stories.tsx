import {
  Button,
  Card,
  CardHeader,
  makeStyles,
  shorthands,
  tokens,
  typography,
} from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  shell: {
    display: 'grid',
    gridTemplateColumns: '180px minmax(0, 1fr)',
    minHeight: '100vh',
    margin: '-24px',
  },
  navigation: {
    padding: tokens.spacingXL,
    backgroundColor: tokens.colorNeutralBackground3,
    borderInlineEndWidth: tokens.strokeWidthThin,
    borderInlineEndStyle: 'solid',
    borderInlineEndColor: tokens.colorNeutralStroke2,
  },
  page: {
    display: 'grid',
    alignContent: 'start',
    gap: tokens.spacingXL,
    padding: tokens.spacingXXXL,
    backgroundColor: tokens.colorNeutralBackground2,
  },
  floating: {
    display: 'grid',
    gap: tokens.spacingXXS,
    width: '200px',
    padding: tokens.spacingXS,
    backgroundColor: tokens.colorNeutralBackgroundFloating,
    backgroundImage: tokens.gradientFloating,
    borderRadius: tokens.borderRadiusLarge,
    cornerShape: tokens.cornerShapeSmooth,
    boxShadow: tokens.elevationDropdown,
    ...shorthands.border(tokens.strokeWidthThin, 'solid', tokens.colorNeutralStroke2),
  },
  item: { justifyContent: 'flex-start' },
  token: { ...typography.caption, color: tokens.colorNeutralForeground3 },
});

const Surfaces = () => {
  const styles = useStyles();
  const token = (name: string) => <span className={styles.token}>{name}</span>;
  return (
    <div className={styles.shell}>
      <div className={styles.navigation}>
        Navigation
        <br />
        {token('Background3')}
      </div>
      <div className={styles.page}>
        <div>
          Page <br />
          {token('Background2')}
        </div>
        <Card>
          <CardHeader header="Card" description="Background1" />
          <Card appearance="sunken" size="small">
            Nested area
            {token('BackgroundNested')}
            <Card appearance="sunken" size="small">
              Nested again
              {token('Translucent, so each level stays visible')}
            </Card>
          </Card>
        </Card>
        <div className={styles.floating}>
          <Button appearance="subtle" className={styles.item}>
            Floating layer
          </Button>
          <Button appearance="subtle" className={styles.item}>
            BackgroundFloating
          </Button>
        </div>
      </div>
    </div>
  );
};

/** From back to front. In the dark theme, each surface is lighter than the one behind it. */
const meta = { title: 'Theme/Surfaces', component: Surfaces } satisfies Meta<typeof Surfaces>;

export default meta;

export const Hierarchy: StoryObj<typeof meta> = {};
