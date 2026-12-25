import {
  Button,
  makeStyles,
  Menu,
  MenuDivider,
  MenuGroup,
  MenuItem,
  MenuPopover,
  MenuTrigger,
  Tooltip,
} from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const Icon = ({ path }: { path: string }) => (
  <svg width="1em" height="1em" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden>
    <path d={path} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const useStyles = makeStyles({ space: { minHeight: '280px' } });

const Example = (props: { defaultOpen?: boolean }) => (
  <div className={useStyles().space}>
    <Menu {...props}>
      <MenuTrigger>
        <Button>Actions</Button>
      </MenuTrigger>
      <MenuPopover>
        <MenuGroup header="Invoice">
          <MenuItem icon={<Icon path="M4 16l1-4 8-8 3 3-8 8z" />} secondaryContent="E">
            Edit
          </MenuItem>
          <MenuItem icon={<Icon path="M7 7h9v9H7zM13 7V4H4v9h3" />} secondaryContent="Ctrl+D">
            Duplicate
          </MenuItem>
          <MenuItem>Send reminder</MenuItem>
          <MenuItem disabled>Refund</MenuItem>
        </MenuGroup>
        <MenuDivider />
        <MenuItem color="danger" icon={<Icon path="M4 6h12M8 6V4h4v2M6 6l1 10h6l1-10" />}>
          Delete
        </MenuItem>
      </MenuPopover>
    </Menu>
  </div>
);

const meta = { title: 'Components/Menu', component: Menu } satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj;

export const Default: Story = { render: () => <Example /> };

export const Open: Story = { tags: ['!autodocs'], render: () => <Example defaultOpen /> };

/** Tooltip and menu work together on one button. */
export const IconButton: Story = {
  render: () => (
    <Menu>
      <MenuTrigger>
        <Tooltip content="More actions" relationship="label" positioning="after">
          <Button appearance="subtle" icon={<Icon path="M5 10h.01M10 10h.01M15 10h.01" />} />
        </Tooltip>
      </MenuTrigger>
      <MenuPopover>
        <MenuItem>Rename</MenuItem>
        <MenuItem>Archive</MenuItem>
      </MenuPopover>
    </Menu>
  ),
};
