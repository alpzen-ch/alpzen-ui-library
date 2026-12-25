import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  Button,
  Card,
  Checkbox,
  Input,
  makeStyles,
  Radio,
  Select,
  Switch,
  Tab,
  TabList,
  tokens,
} from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

const states = ['rest', 'hover', 'active', 'focus'] as const;
const titles = { rest: 'Rest', hover: 'Hover', active: 'Pressed', focus: 'Keyboard focus' };

const examples: { name: string; render: (state: string) => ReactNode }[] = [
  ...(['primary', 'secondary', 'outline', 'subtle', 'transparent'] as const).map((appearance) => ({
    name: `Button ${appearance}`,
    render: () => <Button appearance={appearance}>Save</Button>,
  })),
  {
    name: 'Tab',
    render: (state) => (
      <TabList aria-label={`Example ${state}`}>
        <Tab value="a">Activity</Tab>
      </TabList>
    ),
  },
  {
    name: 'Accordion',
    render: () => (
      <Accordion collapsible appearance="cards">
        <AccordionItem value="a">
          <AccordionHeader>Details</AccordionHeader>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    name: 'Card link',
    render: () => (
      <Card as="a" href="#" size="small">
        Open project
      </Card>
    ),
  },
  { name: 'Input', render: (state) => <Input aria-label={`Name ${state}`} placeholder="Name" /> },
  {
    name: 'Select',
    render: (state) => (
      <Select aria-label={`Currency ${state}`}>
        <option>CHF</option>
      </Select>
    ),
  },
  ...[false, true].map((on) => ({
    name: on ? 'Choice, selected' : 'Choice',
    render: (state: string) => (
      <>
        <Checkbox aria-label={`Checkbox ${state} ${on}`} defaultChecked={on} />{' '}
        <Radio value="a" aria-label={`Radio ${state} ${on}`} defaultChecked={on} />{' '}
        <Switch aria-label={`Switch ${state} ${on}`} defaultChecked={on} />
      </>
    ),
  })),
];

const useStyles = makeStyles({
  page: {
    display: 'grid',
    gridTemplateColumns: '140px repeat(4, minmax(130px, 1fr))',
    alignItems: 'center',
    gap: tokens.spacingXL,
    margin: '-24px',
    padding: tokens.spacingXXXL,
    backgroundColor: tokens.colorNeutralBackground2,
  },
  label: { color: tokens.colorNeutralForeground3 },
});

const Interactions = () => {
  const styles = useStyles();
  return (
    <div className={styles.page}>
      <span />
      {states.map((state) => (
        <strong key={state}>{titles[state]}</strong>
      ))}
      {examples.map(({ name, render }) => [
        <span key={name} className={styles.label}>
          {name}
        </span>,
        ...states.map((state) => (
          <div key={`${name} ${state}`} className={`state-${state}`}>
            {render(`${name} ${state}`)}
          </div>
        )),
      ])}
    </div>
  );
};

/** All states next to each other. Move the mouse over the first column to try them for real. */
const meta = {
  title: 'Theme/Interactions',
  component: Interactions,
  parameters: {
    pseudo: {
      hover: ['.state-hover *'],
      active: ['.state-active *'],
      focusVisible: ['.state-focus *'],
      focusWithin: ['.state-focus *'],
    },
  },
} satisfies Meta<typeof Interactions>;

export default meta;

export const AllStates: StoryObj<typeof meta> = {};
