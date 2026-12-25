import {
  Button,
  Card,
  CardFooter,
  CardHeader,
  Checkbox,
  Field,
  Input,
  makeStyles,
  Radio,
  RadioGroup,
  Select,
  Switch,
  Textarea,
  tokens,
} from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

const useStyles = makeStyles({
  page: {
    boxSizing: 'border-box',
    minHeight: '100vh',
    margin: '-24px',
    padding: tokens.spacingXXXL,
    backgroundColor: tokens.colorNeutralBackground2,
  },
  form: { display: 'grid', gap: tokens.spacingXL, maxWidth: '640px', marginInline: 'auto' },
  fields: { display: 'grid', gap: tokens.spacingXL },
  columns: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
    gap: tokens.spacingL,
  },
  setting: { width: '100%', justifyContent: 'space-between' },
});

const initialEmail = 'billing@';

const SettingsForm = () => {
  const styles = useStyles();
  const [email, setEmail] = useState(initialEmail);
  const [status, setStatus] = useState('');
  const emailError = /^\S+@\S+\.\S+$/.test(email)
    ? undefined
    : 'Enter an address such as name@example.com';
  return (
    <div className={styles.page}>
      <form
        className={styles.form}
        noValidate
        onReset={() => {
          setEmail(initialEmail);
          setStatus('');
        }}
        onSubmit={(event) => {
          event.preventDefault();
          setStatus(emailError ? 'Check the marked field' : 'Saved');
        }}
      >
        <Card>
          <CardHeader
            header={{ as: 'h2', children: 'Workspace' }}
            description="Visible to all members"
          />
          <div className={styles.fields}>
            <Field label="Name" required>
              <Input name="name" defaultValue="Nordwand AG" />
            </Field>
            <div className={styles.columns}>
              <Field label="Billing email" required validationMessage={emailError}>
                <Input
                  name="email"
                  type="email"
                  value={email}
                  onChange={(_, data) => setEmail(data.value)}
                />
              </Field>
              <Field label="Currency" hint="For new invoices">
                <Select name="currency">
                  <option value="chf">Swiss franc (CHF)</option>
                  <option value="eur">Euro (EUR)</option>
                </Select>
              </Field>
            </div>
            <Field label="Invoice note" hint="Printed below the total">
              <Textarea name="note" placeholder="Thank you for your business" />
            </Field>
            <Field label="Billing period">
              <RadioGroup name="period" defaultValue="year" layout="horizontal">
                <Radio value="month" label="Monthly" />
                <Radio value="year" label="Yearly" />
              </RadioGroup>
            </Field>
          </div>
        </Card>
        <Card>
          <CardHeader header={{ as: 'h2', children: 'Notifications' }} />
          <div>
            <Switch
              className={styles.setting}
              name="paid"
              label="Invoice paid"
              labelPosition="before"
              defaultChecked
            />
            <Switch
              className={styles.setting}
              name="overdue"
              label="Invoice overdue"
              labelPosition="before"
            />
          </div>
          <Checkbox name="copy" label="Send a copy to the billing email" defaultChecked />
          <CardFooter>
            <Button type="submit" appearance="primary">
              Save
            </Button>
            <Button type="reset" appearance="subtle">
              Reset
            </Button>
            <span role="status">{status}</span>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
};

const meta = { title: 'Examples/Settings form', component: SettingsForm } satisfies Meta<
  typeof SettingsForm
>;

export default meta;

export const Overview: StoryObj<typeof meta> = {};

export const Compact: StoryObj<typeof meta> = { globals: { density: 'compact' } };

export const Spacious: StoryObj<typeof meta> = { globals: { density: 'spacious' } };
