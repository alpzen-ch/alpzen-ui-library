import { makeStyles, Tab, TabList, tokens } from '@alpzen/react-components';
import type { TabListProps } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useId, useState } from 'react';

const useStyles = makeStyles({
  stack: { display: 'grid', justifyItems: 'start', gap: tokens.spacingXL },
  panel: { padding: `${tokens.spacingL} ${tokens.spacingM}` },
  row: { display: 'flex', gap: tokens.spacingL },
});

const Icon = ({ path }: { path: string }) => (
  <svg width="1em" height="1em" viewBox="0 0 20 20" fill="none" stroke="currentColor">
    <path d={path} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const views = [
  {
    value: 'overview',
    label: 'Overview',
    icon: 'M3 3h6v6H3zM11 3h6v6h-6zM3 11h6v6H3zM11 11h6v6h-6z',
  },
  { value: 'activity', label: 'Activity', icon: 'M2 10h4l2.5-6 3 12L14 10h4' },
  {
    value: 'members',
    label: 'Members',
    icon: 'M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4 16.5c.6-2.6 3-4 6-4s5.4 1.4 6 4',
  },
];

const Example = ({ icons, ...props }: TabListProps & { icons?: boolean }) => (
  <TabList aria-label="Project" defaultSelectedValue="overview" {...props}>
    {views.map(({ value, label, icon }) => (
      <Tab key={value} value={value} icon={icons && <Icon path={icon} />}>
        {label}
      </Tab>
    ))}
    <Tab value="billing" disabled>
      Billing
    </Tab>
  </TabList>
);

const WithPanels = ({ vertical = false, appearance }: TabListProps) => {
  const styles = useStyles();
  const id = useId();
  const [selected, setSelected] = useState('overview');
  return (
    <div className={vertical ? styles.row : undefined}>
      <TabList
        aria-label="Project"
        vertical={vertical}
        appearance={appearance}
        selectedValue={selected}
        onTabSelect={(_, data) => setSelected(data.value)}
      >
        {views.map(({ value, label }) => (
          <Tab key={value} id={`${id}-${value}`} value={value} aria-controls={`${id}-panel`}>
            {label}
          </Tab>
        ))}
      </TabList>
      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-${selected}`}
        tabIndex={0}
        className={styles.panel}
      >
        Content of “{selected}”
      </div>
    </div>
  );
};

const Sizes = () => (
  <div className={useStyles().stack}>
    <Example appearance="segmented" size="small" />
    <Example appearance="segmented" />
    <Example appearance="segmented" size="large" />
  </div>
);

const meta = {
  title: 'Components/Tabs',
  component: TabList,
  argTypes: {
    appearance: { control: 'select', options: ['underline', 'segmented'] },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    vertical: { control: 'boolean' },
    selectTabOnFocus: { control: 'boolean' },
    indicator: { control: false },
  },
  render: (args) => <Example {...args} />,
} satisfies Meta<typeof TabList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Segmented: Story = { args: { appearance: 'segmented' } };
export const Icons: Story = { render: () => <Example icons appearance="segmented" /> };
export const Size: Story = { render: () => <Sizes /> };
export const Panels: Story = { render: () => <WithPanels /> };
export const Vertical: Story = { render: () => <WithPanels vertical /> };
