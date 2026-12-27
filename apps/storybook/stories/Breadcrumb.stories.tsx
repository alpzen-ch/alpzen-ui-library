import { Breadcrumb, BreadcrumbItem } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
  render: () => (
    <Breadcrumb>
      <BreadcrumbItem href="#projects">Projects</BreadcrumbItem>
      <BreadcrumbItem href="#website">Website</BreadcrumbItem>
      <BreadcrumbItem current>Invoices</BreadcrumbItem>
    </Breadcrumb>
  ),
} satisfies Meta<typeof Breadcrumb>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
