import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  makeStyles,
  tokens,
} from '@alpzen/react-components';
import type { AccordionProps } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const useStyles = makeStyles({
  page: {
    margin: '-24px',
    padding: tokens.spacingXXXL,
    backgroundColor: tokens.colorNeutralBackground2,
  },
  content: { maxWidth: '560px' },
});

const questions = [
  {
    value: 'plan',
    title: 'Can I change my plan later?',
    text: 'Yes. Upgrades apply immediately, downgrades at the end of the billing period.',
    icon: 'M4 6h12M4 10h12M4 14h7',
  },
  {
    value: 'data',
    title: 'Where is my data stored?',
    text: 'You choose the region when you create a workspace. It can be exported at any time.',
    icon: 'M10 3 4 5.5v4.5c0 3.5 2.5 6 6 7 3.5-1 6-3.5 6-7V5.5z',
  },
  {
    value: 'team',
    title: 'How do I invite my team?',
    text: 'Open the settings, choose Members and enter the email addresses.',
    icon: 'M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4 16.5c.6-2.6 3-4 6-4s5.4 1.4 6 4',
  },
];

const Icon = ({ path }: { path: string }) => (
  <svg width="1em" height="1em" viewBox="0 0 20 20" fill="none" stroke="currentColor">
    <path d={path} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Example = ({ icons, ...props }: AccordionProps & { icons?: boolean }) => {
  const styles = useStyles();
  return (
    <div className={styles.page}>
      <Accordion collapsible defaultOpenItems="plan" className={styles.content} {...props}>
        {questions.map(({ value, title, text, icon }) => (
          <AccordionItem key={value} value={value}>
            <AccordionHeader as="h2" icon={icons && <Icon path={icon} />}>
              {title}
            </AccordionHeader>
            <AccordionPanel>{text}</AccordionPanel>
          </AccordionItem>
        ))}
        <AccordionItem value="disabled" disabled>
          <AccordionHeader as="h2">Not available yet</AccordionHeader>
          <AccordionPanel>Coming soon</AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  argTypes: {
    appearance: { control: 'select', options: ['divided', 'cards'] },
    multiple: { control: 'boolean' },
    collapsible: { control: 'boolean' },
  },
  render: (args) => <Example {...args} />,
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Cards: Story = { args: { appearance: 'cards' } };
export const Icons: Story = { render: () => <Example icons appearance="cards" /> };
export const Multiple: Story = {
  args: { appearance: 'cards', multiple: true, defaultOpenItems: ['plan', 'team'] },
};
