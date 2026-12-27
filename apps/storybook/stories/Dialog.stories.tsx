import {
  Button,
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
  Select,
  tokens,
} from '@alpzen/react-components';
import type { DialogProps } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const Icon = ({ path }: { path: string }) => (
  <svg width="1em" height="1em" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden>
    <path d={path} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const useStyles = makeStyles({ fields: { display: 'grid', gap: tokens.spacingL } });

type ExampleProps = Pick<DialogProps, 'defaultOpen'>;

const InviteDialog = (props: ExampleProps) => (
  <Dialog {...props}>
    <DialogTrigger>
      <Button appearance="primary">Invite member</Button>
    </DialogTrigger>
    <DialogSurface>
      <DialogBody>
        <DialogTitle
          action={
            <DialogTrigger>
              <Button
                appearance="subtle"
                aria-label="Close"
                icon={<Icon path="M5 5l10 10M15 5 5 15" />}
              />
            </DialogTrigger>
          }
        >
          Invite member
        </DialogTitle>
        <DialogContent className={useStyles().fields}>
          <Field label="Email" hint="They get a link that is valid for 7 days" required>
            <Input type="email" placeholder="name@example.com" />
          </Field>
          <Field label="Role">
            <Select>
              <option>Member</option>
              <option>Admin</option>
            </Select>
          </Field>
        </DialogContent>
        <DialogActions>
          <DialogTrigger>
            <Button appearance="subtle">Cancel</Button>
          </DialogTrigger>
          <DialogTrigger>
            <Button appearance="primary">Send invitation</Button>
          </DialogTrigger>
        </DialogActions>
      </DialogBody>
    </DialogSurface>
  </Dialog>
);

const DeleteDialog = (props: ExampleProps) => (
  <Dialog modalType="alert" {...props}>
    <DialogTrigger>
      <Button>Delete project</Button>
    </DialogTrigger>
    <DialogSurface>
      <DialogBody>
        <DialogTitle>Delete project?</DialogTitle>
        <DialogContent>
          All 24 invoices in it are deleted as well. You cannot undo this.
        </DialogContent>
        <DialogActions>
          <DialogTrigger>
            <Button appearance="subtle">Keep project</Button>
          </DialogTrigger>
          <DialogTrigger>
            <Button appearance="primary">Delete</Button>
          </DialogTrigger>
        </DialogActions>
      </DialogBody>
    </DialogSurface>
  </Dialog>
);

const TermsDialog = (props: ExampleProps) => (
  <Dialog {...props}>
    <DialogTrigger>
      <Button>Read terms</Button>
    </DialogTrigger>
    <DialogSurface>
      <DialogBody>
        <DialogTitle>Terms</DialogTitle>
        <DialogContent tabIndex={0}>
          {Array.from({ length: 24 }, (_, index) => (
            <p key={index}>
              {index + 1}. Only this part scrolls. The title and the actions always stay visible.
            </p>
          ))}
        </DialogContent>
        <DialogActions>
          <DialogTrigger>
            <Button appearance="primary">Accept</Button>
          </DialogTrigger>
        </DialogActions>
      </DialogBody>
    </DialogSurface>
  </Dialog>
);

const FormDialog = (props: ExampleProps) => (
  <Dialog {...props}>
    <DialogTrigger>
      <Button>New customer</Button>
    </DialogTrigger>
    <DialogSurface>
      <form onSubmit={(event) => event.preventDefault()}>
        <DialogBody>
          <DialogTitle>New customer</DialogTitle>
          <DialogContent className={useStyles().fields}>
            {['Company', 'Contact', 'Email', 'Phone', 'Street', 'City', 'Country'].map((label) => (
              <Field key={label} label={label}>
                <Input />
              </Field>
            ))}
          </DialogContent>
          <DialogActions>
            <Button type="submit" appearance="primary">
              Create
            </Button>
          </DialogActions>
        </DialogBody>
      </form>
    </DialogSurface>
  </Dialog>
);

const meta = { title: 'Components/Dialog', component: Dialog } satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj;

export const Default: Story = { render: () => <InviteDialog /> };
export const Alert: Story = { render: () => <DeleteDialog /> };
export const LongContent: Story = { render: () => <TermsDialog /> };

// Open from the start, for the screenshots. They would cover the documentation page.
export const Open: Story = { tags: ['!autodocs'], render: () => <InviteDialog defaultOpen /> };
export const AlertOpen: Story = {
  tags: ['!autodocs'],
  render: () => <DeleteDialog defaultOpen />,
};
export const LongContentOpen: Story = {
  tags: ['!autodocs'],
  render: () => <TermsDialog defaultOpen />,
};
export const FormOpen: Story = { tags: ['!autodocs'], render: () => <FormDialog defaultOpen /> };
