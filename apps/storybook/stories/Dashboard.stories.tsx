import {
  Badge,
  Button,
  Card,
  CardHeader,
  createFocusOutlineStyle,
  createHoverStyle,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  DialogTrigger,
  Field,
  Input,
  makeStyles,
  Menu,
  MenuItem,
  MenuPopover,
  MenuTrigger,
  mergeClasses,
  shorthands,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  ToastProvider,
  tokens,
  typography,
  useToastController,
} from '@alpzen/react-components';
import type { SortDirection } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

const revenue = [
  ['Jan', 42],
  ['Feb', 45],
  ['Mar', 51],
  ['Apr', 49],
  ['May', 58],
  ['Jun', 63],
  ['Jul', 61],
  ['Aug', 70],
  ['Sep', 74],
  ['Oct', 82],
  ['Nov', 88],
  ['Dec', 96],
] as const;

const kpis = [
  { label: 'Revenue', value: 'CHF 96k', change: '+9.1%', good: true },
  { label: 'Active customers', value: '1,284', change: '+4.3%', good: true },
  { label: 'Churn', value: '2.4%', change: '+0.3 pts', good: false },
];

const invoices = [
  { customer: 'Nordwand AG', status: 'Paid', amount: 4200 },
  { customer: 'Seeblick GmbH', status: 'Pending', amount: 1150 },
  { customer: 'Gipfel Studio', status: 'Overdue', amount: 890 },
  { customer: 'Lawine Labs', status: 'Paid', amount: 2640 },
] as const;

const axisMax = 100;

const icons = {
  overview: 'M3 3h6v6H3zM11 3h6v6h-6zM3 11h6v6H3zM11 11h6v6h-6z',
  customers: 'M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4 16.5c.6-2.6 3-4 6-4s5.4 1.4 6 4',
  invoices: 'M5 3h10v14l-2.5-1.500L10 17l-2.5-1.500L5 17zM8 7h4M8 10.500h4',
  settings: 'M3 6h8M15 6h2M3 14h2M9 14h8M13 4v4M7 12v4',
  add: 'M10 4v12M4 10h12',
  export: 'M10 3v9M6.5 8.5 10 12l3.5-3.500M4 16h12',
  search: 'M9 14.500a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11ZM13 13l4 4',
};

const Icon = ({ name }: { name: keyof typeof icons }) => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d={icons[name]} />
  </svg>
);

const navigation = [
  { label: 'Overview', icon: 'overview' },
  { label: 'Customers', icon: 'customers' },
  { label: 'Invoices', icon: 'invoices' },
  { label: 'Settings', icon: 'settings' },
] as const;

const filters = ['All', 'Paid', 'Pending', 'Overdue'] as const;

const useStyles = makeStyles({
  shell: {
    display: 'grid',
    gridTemplateColumns: '220px minmax(0, 1fr)',
    margin: '-24px',
    minHeight: '100vh',
    '@media (max-width: 800px)': { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
  sidebar: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingXXS,
    boxSizing: 'border-box',
    padding: tokens.spacingM,
    backgroundColor: tokens.colorNeutralBackground3,
    borderInlineEndWidth: tokens.strokeWidthThin,
    borderInlineEndStyle: 'solid',
    borderInlineEndColor: tokens.colorNeutralStroke2,
    '@media (max-width: 800px)': { display: 'none' },
  },
  workspace: {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacingS,
    padding: tokens.spacingS,
    marginBottom: tokens.spacingM,
    fontWeight: tokens.fontWeightSemibold,
  },
  logo: {
    display: 'grid',
    placeItems: 'center',
    width: '28px',
    height: '28px',
    color: tokens.colorNeutralForegroundOnBrand,
    backgroundColor: tokens.colorBrandBackground,
    borderRadius: tokens.borderRadiusMedium,
    cornerShape: tokens.cornerShapeSmooth,
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacingS,
    minHeight: tokens.controlHeightMedium,
    boxSizing: 'border-box',
    paddingInline: tokens.spacingS,
    color: tokens.colorNeutralForeground2,
    textDecorationLine: 'none',
    borderRadius: tokens.borderRadiusMedium,
    cornerShape: tokens.cornerShapeSmooth,
    ...createHoverStyle({ backgroundColor: tokens.colorSubtleBackgroundHover }),
    ':active': { backgroundColor: tokens.colorSubtleBackgroundPressed },
    '& > svg': { fontSize: tokens.iconSizeMedium },
  },
  navItemCurrent: {
    color: tokens.colorNeutralForeground1,
    fontWeight: tokens.fontWeightMedium,
    backgroundColor: tokens.colorNeutralBackgroundControl,
    boxShadow: tokens.elevationControl,
    ...createHoverStyle({ backgroundColor: tokens.colorNeutralBackgroundControl }),
    ':active': { backgroundColor: tokens.colorNeutralBackgroundControl },
  },
  page: {
    display: 'grid',
    // Never wider than the window, whatever is inside.
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: tokens.spacingXL,
    alignContent: 'start',
    boxSizing: 'border-box',
    padding: tokens.spacingXXXL,
    backgroundColor: tokens.colorNeutralBackground2,
  },
  toolbar: { display: 'flex', flexWrap: 'wrap', gap: tokens.spacingXS },
  header: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: tokens.spacingS },
  title: {
    margin: 0,
    marginInlineEnd: 'auto',
    ...typography.pageTitle,
  },
  kpis: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: tokens.spacingL,
  },
  columns: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
    gap: tokens.spacingL,
    alignItems: 'start',
  },
  muted: { color: tokens.colorNeutralForeground3 },
  value: {
    marginBlock: tokens.spacingXS,
    ...typography.figure,
  },
  chart: {
    position: 'relative',
    display: 'flex',
    height: '160px',
    marginTop: tokens.spacingXXXL,
    borderBottom: `1px solid ${tokens.colorNeutralStroke1}`,
  },
  column: {
    position: 'relative',
    flex: 1,
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    borderRadius: tokens.borderRadiusSmall,
    ':hover': { backgroundColor: tokens.colorSubtleBackgroundHover },
  },
  focus: createFocusOutlineStyle(),
  bar: {
    width: 'min(24px, calc(100% - 2px))',
    backgroundColor: tokens.colorBrandStroke1,
    borderRadius: '4px 4px 0 0',
  },
  tooltip: {
    position: 'absolute',
    bottom: '100%',
    zIndex: 1,
    padding: `${tokens.spacingXS} ${tokens.spacingS}`,
    whiteSpace: 'nowrap',
    pointerEvents: 'none',
    fontSize: tokens.fontSizeBase200,
    lineHeight: tokens.lineHeightBase200,
    backgroundColor: tokens.colorNeutralBackgroundFloating,
    borderRadius: tokens.borderRadiusMedium,
    backgroundImage: tokens.gradientFloating,
    boxShadow: tokens.elevationDropdown,
    ...shorthands.border(tokens.strokeWidthThin, 'solid', tokens.colorNeutralStroke2),
  },
  months: { display: 'flex', marginTop: tokens.spacingXS, fontSize: tokens.fontSizeBase200 },
  month: { flex: 1, textAlign: 'center' },
  search: { width: '160px' },
  fields: { display: 'grid', gap: tokens.spacingL },
  kpi: { gap: 0 },
  details: { marginTop: tokens.spacingM },
});

const RevenueChart = () => {
  const styles = useStyles();
  const [active, setActive] = useState<string>();
  return (
    <>
      <div className={styles.chart}>
        {revenue.map(([month, value]) => (
          <div
            key={month}
            role="img"
            tabIndex={0}
            aria-label={`${month}: CHF ${value}k`}
            className={mergeClasses(styles.column, styles.focus)}
            onMouseEnter={() => setActive(month)}
            onMouseLeave={() => setActive(undefined)}
            onFocus={() => setActive(month)}
            onBlur={() => setActive(undefined)}
          >
            {active === month && (
              <div className={styles.tooltip}>
                {month} <strong>CHF {value}k</strong>
              </div>
            )}
            <div className={styles.bar} style={{ height: `${(value / axisMax) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className={mergeClasses(styles.months, styles.muted)} aria-hidden>
        {revenue.map(([month]) => (
          <span key={month} className={styles.month}>
            {month}
          </span>
        ))}
      </div>
      <details className={styles.details}>
        <summary>Show as table</summary>
        <Table size="small" aria-label="Monthly revenue">
          <TableBody>
            {revenue.map(([month, value]) => (
              <TableRow key={month}>
                <TableCell>{month}</TableCell>
                <TableCell align="end">CHF {value}k</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </details>
    </>
  );
};

const statusColor = { Paid: 'success', Pending: 'warning', Overdue: 'danger' } as const;

const Invoices = () => {
  const styles = useStyles();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [direction, setDirection] = useState<SortDirection>('descending');
  const rows = invoices
    .filter(
      ({ customer, status }) =>
        customer.toLowerCase().includes(query.toLowerCase()) &&
        (filter === 'All' || filter === status),
    )
    .sort((a, b) => (direction === 'ascending' ? a.amount - b.amount : b.amount - a.amount));

  return (
    <Card as="section">
      <CardHeader
        header={{ as: 'h2', children: 'Recent invoices' }}
        description="Sample data"
        action={
          <Input
            type="search"
            aria-label="Search customers"
            placeholder="Search"
            contentBefore={<Icon name="search" />}
            className={styles.search}
            value={query}
            onChange={(_, data) => setQuery(data.value)}
          />
        }
      />
      <div role="group" aria-label="Filter by status" className={styles.toolbar}>
        {filters.map((name) => (
          <Button
            key={name}
            size="small"
            appearance={filter === name ? 'secondary' : 'subtle'}
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
          </Button>
        ))}
      </div>
      <Table aria-label="Recent invoices">
        <TableHeader>
          <TableRow>
            <TableHeaderCell>Customer</TableHeaderCell>
            <TableHeaderCell>Status</TableHeaderCell>
            <TableHeaderCell
              align="end"
              sortDirection={direction}
              onSort={(_, data) => setDirection(data.sortDirection)}
            >
              Amount
            </TableHeaderCell>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(({ customer, status, amount }) => (
            <TableRow key={customer}>
              <TableCell>{customer}</TableCell>
              <TableCell>
                <Badge color={statusColor[status]}>{status}</Badge>
              </TableCell>
              <TableCell align="end">CHF {amount.toLocaleString('en')}</TableCell>
            </TableRow>
          ))}
          {rows.length === 0 && (
            <TableRow>
              <TableCell colSpan={3} align="center" className={styles.muted}>
                No invoices found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Card>
  );
};

const NewInvoice = () => {
  const { showToast } = useToastController();
  return (
    <Dialog>
      <DialogTrigger>
        <Button appearance="primary" icon={<Icon name="add" />}>
          New invoice
        </Button>
      </DialogTrigger>
      <DialogSurface>
        <DialogBody>
          <DialogTitle>New invoice</DialogTitle>
          <DialogContent className={useStyles().fields}>
            <Field label="Customer" required>
              <Input />
            </Field>
            <Field label="Amount" required>
              <Input type="number" contentAfter="CHF" />
            </Field>
          </DialogContent>
          <DialogActions>
            <DialogTrigger>
              <Button appearance="subtle">Cancel</Button>
            </DialogTrigger>
            <DialogTrigger>
              <Button
                appearance="primary"
                onClick={() => showToast({ intent: 'success', title: 'Invoice created' })}
              >
                Create
              </Button>
            </DialogTrigger>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
};

const Dashboard = () => {
  const styles = useStyles();
  return (
    <ToastProvider>
      <div className={styles.shell}>
        <nav aria-label="Main" className={styles.sidebar}>
          <div className={styles.workspace}>
            <span className={styles.logo} aria-hidden>
              A
            </span>
            Alpzen
          </div>
          {navigation.map(({ label, icon }) => (
            <a
              key={label}
              href="#"
              aria-current={label === 'Overview' ? 'page' : undefined}
              className={mergeClasses(
                styles.navItem,
                styles.focus,
                label === 'Overview' && styles.navItemCurrent,
              )}
              onClick={(event) => event.preventDefault()}
            >
              <Icon name={icon} />
              {label}
            </a>
          ))}
        </nav>
        <main className={styles.page}>
          <header className={styles.header}>
            <h1 className={styles.title}>Overview</h1>
            <Button appearance="subtle">Help</Button>
            <Menu positioning="below-end">
              <MenuTrigger>
                <Button icon={<Icon name="export" />}>Export</Button>
              </MenuTrigger>
              <MenuPopover>
                <MenuItem secondaryContent=".csv">Spreadsheet</MenuItem>
                <MenuItem secondaryContent=".pdf">Document</MenuItem>
              </MenuPopover>
            </Menu>
            <NewInvoice />
          </header>

          <div className={styles.kpis}>
            {kpis.map(({ label, value, change, good }) => (
              <Card key={label} as="section" className={styles.kpi}>
                <div className={styles.muted}>{label}</div>
                <div className={styles.value}>{value}</div>
                <div className={styles.muted}>
                  <Badge color={good ? 'success' : 'danger'}>{change}</Badge> vs. November
                </div>
              </Card>
            ))}
          </div>

          <div className={styles.columns}>
            <Card as="section">
              <CardHeader
                header={{ as: 'h2', children: 'Monthly revenue' }}
                description="Sample data, CHF thousands"
              />
              <RevenueChart />
            </Card>
            <Invoices />
          </div>
        </main>
      </div>
    </ToastProvider>
  );
};

/** Shows how the components work together in a typical SaaS product. */
const meta = { title: 'Examples/SaaS Dashboard', component: Dashboard } satisfies Meta<
  typeof Dashboard
>;

export default meta;

export const Overview: StoryObj<typeof meta> = {};

export const Compact: StoryObj<typeof meta> = { globals: { density: 'compact' } };

export const Spacious: StoryObj<typeof meta> = { globals: { density: 'spacious' } };
