import {
  AlpzenProvider,
  Button,
  Card,
  CardHeader,
  Checkbox,
  Field,
  Input,
  makeStyles,
  Select,
  Switch,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableRow,
  TabList,
  tokens,
} from '@alpzen/react-components';
import type { Density as DensityName } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const densities: DensityName[] = ['compact', 'comfortable', 'spacious'];

const useStyles = makeStyles({
  page: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    alignItems: 'start',
    gap: tokens.spacingXL,
    minHeight: '100vh',
    boxSizing: 'border-box',
    margin: '-24px',
    padding: tokens.spacingXXXL,
    backgroundColor: tokens.colorNeutralBackground2,
  },
  provider: { backgroundColor: 'transparent' },
  row: { display: 'flex', gap: tokens.spacingS },
  title: { textTransform: 'capitalize' },
});

const Density = () => {
  const styles = useStyles();
  return (
    <div className={styles.page}>
      {densities.map((density) => (
        <AlpzenProvider key={density} density={density} className={styles.provider}>
          <Card data-density={density}>
            <CardHeader header={{ children: density, className: styles.title }} />
            <div className={styles.row} data-row>
              <Button appearance="primary">Save</Button>
              <Input aria-label="Name" placeholder="Name" />
            </div>
            <div className={styles.row} data-row>
              <TabList aria-label="View" appearance="segmented" defaultSelectedValue="list">
                <Tab value="list">List</Tab>
                <Tab value="board">Board</Tab>
              </TabList>
              <Select aria-label="Currency">
                <option>CHF</option>
              </Select>
            </div>
            <Field label="Company" hint="Shown on invoices">
              <Input defaultValue="Nordwand AG" />
            </Field>
            <div>
              <Checkbox label="Send a copy" defaultChecked />
              <br />
              <Switch label="Notifications" defaultChecked />
            </div>
            <Table aria-label="Invoices">
              <TableBody>
                {['Nordwand AG', 'Gipfel Studio', 'Lawine Labs'].map((name) => (
                  <TableRow key={name}>
                    <TableCell>{name}</TableCell>
                    <TableCell align="end">CHF 890</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </AlpzenProvider>
      ))}
    </div>
  );
};

/** Set with `density` on `AlpzenProvider`. Controls in one row always have the same height. */
const meta = { title: 'Theme/Density', component: Density } satisfies Meta<typeof Density>;

export default meta;

export const Compare: StoryObj<typeof meta> = {};
