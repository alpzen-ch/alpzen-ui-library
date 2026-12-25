import { makeStyles, tokens, typography } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const roles = Object.keys(typography) as (keyof typeof typography)[];

const useRoleStyles = makeStyles(typography);
const useStyles = makeStyles({
  list: {
    display: 'grid',
    gridTemplateColumns: 'max-content minmax(0, 1fr)',
    alignItems: 'baseline',
    columnGap: tokens.spacingXXXL,
    rowGap: tokens.spacingXL,
    padding: tokens.spacingL,
  },
  name: { ...typography.caption, color: tokens.colorNeutralForeground3 },
});

const Typography = () => {
  const styles = useStyles();
  const roleStyles = useRoleStyles();
  return (
    <div className={styles.list}>
      {[...roles].reverse().map((role) => [
        <span key={role} className={styles.name}>
          {role}
        </span>,
        <span key={`${role} text`} className={roleStyles[role]}>
          Quarterly revenue 2,480
        </span>,
      ])}
    </div>
  );
};

/** Text roles, used with `typography` in `makeStyles`. */
const meta = { title: 'Theme/Typography', component: Typography } satisfies Meta<typeof Typography>;

export default meta;

export const Roles: StoryObj<typeof meta> = {};
