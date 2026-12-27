// The examples in llms.txt. They are checked by TypeScript and rendered in examples.test.tsx.
// `scripts/build-llms.mjs` copies what is inside each function.
import { useState } from 'react';
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AlpzenProvider,
  alpzenDarkTheme,
  Avatar,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Card,
  CardFooter,
  CardHeader,
  Checkbox,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  DialogTrigger,
  Divider,
  Field,
  Input,
  Link,
  Menu,
  MenuDivider,
  MenuItem,
  MenuPopover,
  MenuTrigger,
  MessageBar,
  Popover,
  PopoverSurface,
  PopoverTrigger,
  ProgressBar,
  Radio,
  RadioGroup,
  Select,
  Skeleton,
  SkeletonItem,
  Spinner,
  Switch,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  TabList,
  Textarea,
  Tooltip,
  useToastController,
} from '../src/index.js';

const MoreIcon = () => (
  <svg width="1em" height="1em" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M4 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
  </svg>
);

export const AlpzenProviderExample = () => {
  // Can be nested, for example for a dark area. Theme, density and direction are inherited.
  return (
    <AlpzenProvider theme={alpzenDarkTheme} density="compact">
      <Button>Dark and compact</Button>
    </AlpzenProvider>
  );
};

export const AccordionExample = () => {
  return (
    <Accordion collapsible defaultOpenItems="shipping">
      <AccordionItem value="shipping">
        <AccordionHeader as="h3">Shipping</AccordionHeader>
        <AccordionPanel>Within two days.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionHeader as="h3">Returns</AccordionHeader>
        <AccordionPanel>Free for 30 days.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
};

export const AvatarExample = () => {
  return (
    <>
      <Avatar name="Anna Keller" image={{ src: '/anna.jpg' }} />
      <Avatar name="Nordwand AG" shape="rounded" color="brand" />
    </>
  );
};

export const BadgeExample = () => {
  return <Badge color="success">Paid</Badge>;
};

export const BreadcrumbExample = () => {
  return (
    <Breadcrumb>
      <BreadcrumbItem href="/projects">Projects</BreadcrumbItem>
      <BreadcrumbItem current>Website</BreadcrumbItem>
    </Breadcrumb>
  );
};

export const ButtonExample = () => {
  return (
    <>
      <Button appearance="primary">Save</Button>
      <Button icon={<MoreIcon />} aria-label="More" appearance="subtle" />
      <Button as="a" href="/docs">
        Docs
      </Button>
    </>
  );
};

export const CardExample = () => {
  return (
    <Card as="section">
      <CardHeader
        header={{ as: 'h2', children: 'Invoice 1042' }}
        description="Nordwand AG"
        action={<Button icon={<MoreIcon />} aria-label="More" appearance="subtle" />}
      />
      CHF 4’200
      <CardFooter>
        <Button>Send reminder</Button>
      </CardFooter>
    </Card>
  );
};

export const CheckboxExample = () => {
  const [accepted, setAccepted] = useState(false);
  return (
    <Checkbox
      label="I accept the terms"
      checked={accepted}
      onChange={(_, data) => setAccepted(data.checked === true)}
    />
  );
};

export const DialogExample = () => {
  // DialogTrigger opens the dialog outside of the surface, and closes it inside.
  return (
    <Dialog>
      <DialogTrigger>
        <Button>Delete</Button>
      </DialogTrigger>
      <DialogSurface>
        <DialogBody>
          <DialogTitle>Delete invoice?</DialogTitle>
          <DialogContent>This cannot be undone.</DialogContent>
          <DialogActions>
            <DialogTrigger>
              <Button>Cancel</Button>
            </DialogTrigger>
            <DialogTrigger>
              <Button appearance="primary">Delete</Button>
            </DialogTrigger>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
};

export const DividerExample = () => {
  return <Divider>or</Divider>;
};

export const FieldExample = () => {
  const [email, setEmail] = useState('');
  const invalid = email !== '' && !email.includes('@');
  return (
    <Field
      label="Email"
      hint="We send the invoice there."
      required
      validationMessage={invalid ? 'Enter an address like name@example.com' : undefined}
    >
      <Input type="email" value={email} onChange={(_, data) => setEmail(data.value)} />
    </Field>
  );
};

export const InputExample = () => {
  const [query, setQuery] = useState('');
  return (
    <Input
      type="search"
      aria-label="Search invoices"
      value={query}
      onChange={(_, data) => setQuery(data.value)}
    />
  );
};

export const LinkExample = () => {
  return (
    <p>
      Read the <Link href="/terms">terms</Link>.
    </p>
  );
};

export const MenuExample = () => {
  return (
    <Menu>
      <MenuTrigger>
        <Button icon={<MoreIcon />} aria-label="More" appearance="subtle" />
      </MenuTrigger>
      <MenuPopover>
        <MenuItem onClick={() => console.log('edit')}>Edit</MenuItem>
        <MenuDivider />
        <MenuItem color="danger" onClick={() => console.log('delete')}>
          Delete
        </MenuItem>
      </MenuPopover>
    </Menu>
  );
};

export const MessageBarExample = () => {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <MessageBar
      intent="warning"
      title="Your trial ends in 3 days."
      actions={
        <Button size="small" appearance="outline">
          Upgrade
        </Button>
      }
      onDismiss={() => setVisible(false)}
    >
      After that, your projects are read-only.
    </MessageBar>
  );
};

export const PopoverExample = () => {
  return (
    <Popover>
      <PopoverTrigger>
        <Button>Filter</Button>
      </PopoverTrigger>
      <PopoverSurface aria-label="Filter">
        <Checkbox label="Only open invoices" />
      </PopoverSurface>
    </Popover>
  );
};

export const ProgressBarExample = () => {
  return <ProgressBar aria-label="Upload" value={0.6} />;
};

export const RadioExample = () => {
  const [plan, setPlan] = useState('free');
  return (
    <Field label="Plan">
      <RadioGroup value={plan} onChange={(_, data) => setPlan(data.value)}>
        <Radio value="free" label="Free" />
        <Radio value="team" label="Team" />
      </RadioGroup>
    </Field>
  );
};

export const SelectExample = () => {
  const [country, setCountry] = useState('ch');
  return (
    <Field label="Country">
      <Select value={country} onChange={(_, data) => setCountry(data.value)}>
        <option value="ch">Switzerland</option>
        <option value="de">Germany</option>
      </Select>
    </Field>
  );
};

export const SkeletonExample = () => {
  return (
    <Skeleton aria-label="Loading customer">
      <SkeletonItem shape="circle" width={40} />
      <SkeletonItem width="60%" />
    </Skeleton>
  );
};

export const SpinnerExample = () => {
  return (
    <>
      <Spinner label="Loading invoices" />
      <Button
        appearance="primary"
        disabledFocusable
        icon={<Spinner size="small" color="inherit" />}
      >
        Saving
      </Button>
    </>
  );
};

export const SwitchExample = () => {
  const [enabled, setEnabled] = useState(true);
  return (
    <Switch
      label="Email notifications"
      checked={enabled}
      onChange={(_, data) => setEnabled(data.checked)}
    />
  );
};

export const TableExample = () => {
  return (
    <Table aria-label="Invoices">
      <TableHeader>
        <TableRow>
          <TableHeaderCell>Customer</TableHeaderCell>
          <TableHeaderCell align="end">Amount</TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Nordwand AG</TableCell>
          <TableCell align="end">CHF 4’200</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
};

export const TabsExample = () => {
  const [view, setView] = useState('overview');
  return (
    <>
      <TabList
        aria-label="Project"
        selectedValue={view}
        onTabSelect={(_, data) => setView(data.value)}
      >
        <Tab id="tab-overview" value="overview" aria-controls="panel">
          Overview
        </Tab>
        <Tab id="tab-members" value="members" aria-controls="panel">
          Members
        </Tab>
      </TabList>
      <div id="panel" role="tabpanel" aria-labelledby={`tab-${view}`} tabIndex={0}>
        {view === 'overview' ? 'Overview' : 'Members'}
      </div>
    </>
  );
};

export const TextareaExample = () => {
  return (
    <Field label="Message">
      <Textarea rows={4} />
    </Field>
  );
};

export const ToastExample = () => {
  // Needs a ToastProvider around the app.
  const { showToast } = useToastController();
  const remove = () =>
    showToast({
      intent: 'success',
      title: 'Invoice deleted',
      action: (
        <Button size="small" onClick={() => showToast({ title: 'Invoice restored' })}>
          Undo
        </Button>
      ),
    });
  return <Button onClick={remove}>Delete</Button>;
};

export const TooltipExample = () => {
  // With relationship="label", the tooltip names the button. No aria-label is needed.
  return (
    <Tooltip content="More actions" relationship="label">
      <Button icon={<MoreIcon />} appearance="subtle" />
    </Tooltip>
  );
};
