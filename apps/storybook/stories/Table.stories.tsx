import {
  Badge,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
} from '@alpzen/react-components';
import type { SortDirection, TableProps } from '@alpzen/react-components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

const members = [
  { name: 'Mia Keller', role: 'Admin', projects: 12 },
  { name: 'Noah Frei', role: 'Editor', projects: 4 },
  { name: 'Lea Baumann', role: 'Viewer', projects: 7 },
];

const Members = (props: TableProps) => {
  const [direction, setDirection] = useState<SortDirection>('ascending');
  const rows = [...members].sort((a, b) =>
    direction === 'ascending' ? a.projects - b.projects : b.projects - a.projects,
  );
  return (
    <Table aria-label="Members" {...props}>
      <TableHeader>
        <TableRow>
          <TableHeaderCell>Name</TableHeaderCell>
          <TableHeaderCell>Role</TableHeaderCell>
          <TableHeaderCell
            align="end"
            sortDirection={direction}
            onSort={(_, data) => setDirection(data.sortDirection)}
          >
            Projects
          </TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(({ name, role, projects }) => (
          <TableRow key={name}>
            <TableCell>{name}</TableCell>
            <TableCell>
              <Badge>{role}</Badge>
            </TableCell>
            <TableCell align="end">{projects}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

const meta = {
  title: 'Components/Table',
  component: Table,
  argTypes: { size: { control: 'select', options: ['small', 'medium'] } },
  render: (args) => <Members {...args} />,
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sortable: Story = {};
export const Small: Story = { args: { size: 'small' } };
