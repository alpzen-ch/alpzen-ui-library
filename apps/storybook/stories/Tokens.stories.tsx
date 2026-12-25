import { alpzenBrand, makeStyles, tokens, typography } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const groups = {
  'Text and icons': /^colorNeutralForeground/,
  Surfaces: /^colorNeutral(Background|Track)|^colorSubtle/,
  Lines: /^colorNeutralStroke|^colorStroke/,
  Brand: /^colorBrand/,
  Status: /^color(Success|Warning|Danger)/,
};

const useStyles = makeStyles({
  sections: { display: 'grid', gap: tokens.spacingXXXL },
  title: { ...typography.subtitle, margin: 0, marginBottom: tokens.spacingM },
  ramp: {
    display: 'flex',
    overflow: 'hidden',
    borderRadius: tokens.borderRadiusMedium,
    cornerShape: tokens.cornerShapeSmooth,
  },
  step: { flex: 1, height: '56px' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
    gap: tokens.spacingM,
  },
  item: { ...typography.caption, display: 'flex', alignItems: 'center', gap: tokens.spacingS },
  swatch: {
    width: '40px',
    height: '40px',
    flexShrink: 0,
    borderRadius: tokens.borderRadiusMedium,
    boxShadow: `inset 0 0 0 1px ${tokens.colorNeutralStroke2}`,
  },
});

const Colors = () => {
  const styles = useStyles();
  return (
    <div className={styles.sections}>
      <section>
        <h2 className={styles.title}>Brand ramp</h2>
        <div className={styles.ramp}>
          {Object.entries(alpzenBrand).map(([step, color]) => (
            <div key={step} title={step} className={styles.step} style={{ background: color }} />
          ))}
        </div>
      </section>
      {Object.entries(groups).map(([title, pattern]) => (
        <section key={title}>
          <h2 className={styles.title}>{title}</h2>
          <div className={styles.grid}>
            {Object.entries(tokens)
              .filter(([name]) => pattern.test(name))
              .map(([name, value]) => (
                <div key={name} className={styles.item}>
                  <div className={styles.swatch} style={{ backgroundColor: value }} />
                  {name}
                </div>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
};

const meta = { title: 'Theme/Colors', component: Colors } satisfies Meta<typeof Colors>;

export default meta;

export const AllColors: StoryObj<typeof meta> = {};
