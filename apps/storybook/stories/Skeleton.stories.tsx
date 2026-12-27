import {
  Button,
  Card,
  makeStyles,
  Skeleton,
  SkeletonItem,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  tokens,
  typography,
} from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  row: { display: 'flex', flexWrap: 'wrap', gap: tokens.spacingL },
  card: { width: '300px' },
  person: { display: 'flex', alignItems: 'center', gap: tokens.spacingM },
  avatar: {
    display: 'grid',
    placeItems: 'center',
    flexShrink: 0,
    width: '40px',
    height: '40px',
    borderRadius: tokens.borderRadiusCircular,
    backgroundColor: tokens.colorBrandBackgroundSubtle,
  },
  grow: { flexGrow: 1 },
  name: typography.subtitle,
  text: { marginBlock: tokens.spacingM },
});

const Loading = () => {
  const styles = useStyles();
  return (
    <Card className={styles.card}>
      <Skeleton aria-label="Loading customer">
        <div className={styles.person}>
          <SkeletonItem shape="circle" width={40} />
          <div className={styles.grow}>
            <SkeletonItem className={styles.name} width="60%" />
            <SkeletonItem width="40%" />
          </div>
        </div>
        <div className={styles.text}>
          <SkeletonItem />
          <SkeletonItem width="70%" />
        </div>
        <SkeletonItem shape="rectangle" width={112} height={tokens.controlHeightMedium} />
      </Skeleton>
    </Card>
  );
};

const Loaded = () => {
  const styles = useStyles();
  return (
    <Card className={styles.card}>
      <div>
        <div className={styles.person}>
          <div className={styles.avatar} aria-hidden>
            N
          </div>
          <div className={styles.grow}>
            <div className={styles.name}>Nordwand AG</div>
            <div>Zermatt</div>
          </div>
        </div>
        <div className={styles.text}>Customer since 2021, with 24 invoices and no open amount.</div>
        <Button>Open customer</Button>
      </div>
    </Card>
  );
};

const Comparison = () => (
  <div className={useStyles().row}>
    <Loading />
    <Loaded />
  </div>
);

const LoadingTable = () => (
  <Table aria-label="Invoices" aria-busy>
    <TableHeader>
      <TableRow>
        <TableHeaderCell>Customer</TableHeaderCell>
        <TableHeaderCell>Status</TableHeaderCell>
      </TableRow>
    </TableHeader>
    <TableBody>
      {[70, 50, 60].map((width) => (
        <TableRow key={width}>
          <TableCell>
            <SkeletonItem width={`${width}%`} />
          </TableCell>
          <TableCell>
            <SkeletonItem width={64} />
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

const meta = { title: 'Components/Skeleton', component: Skeleton } satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj;

/** The placeholder has the same size as the content that replaces it. */
export const Default: Story = { render: () => <Comparison /> };
export const InTable: Story = { render: () => <LoadingTable /> };
