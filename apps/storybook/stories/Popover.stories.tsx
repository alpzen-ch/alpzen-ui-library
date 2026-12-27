import {
  Button,
  Checkbox,
  Field,
  Input,
  makeStyles,
  Popover,
  PopoverSurface,
  PopoverTrigger,
  tokens,
} from '@alpzen/react-components';
import type { PopoverProps } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  content: { display: 'grid', gap: tokens.spacingM, width: '240px' },
  row: { display: 'flex', gap: tokens.spacingS },
});

const Filter = (props: Pick<PopoverProps, 'defaultOpen'>) => {
  const styles = useStyles();
  return (
    <div className={styles.row}>
      <Popover {...props}>
        <PopoverTrigger>
          <Button>Filter</Button>
        </PopoverTrigger>
        <PopoverSurface>
          <div className={styles.content}>
            <Field label="Customer">
              <Input />
            </Field>
            <Checkbox label="Only open invoices" />
            <Button appearance="primary">Apply</Button>
          </div>
        </PopoverSurface>
      </Popover>
      <Button appearance="subtle">Export</Button>
    </div>
  );
};

const meta = { title: 'Components/Popover', component: Popover } satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj;

export const Default: Story = { render: () => <Filter /> };
export const Open: Story = { tags: ['!autodocs'], render: () => <Filter defaultOpen /> };
