import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Breadcrumb, BreadcrumbItem } from './index.js';

it('is a navigation with links and the open page', () => {
  render(
    <Breadcrumb>
      <BreadcrumbItem href="/projects">Projects</BreadcrumbItem>
      <BreadcrumbItem current>Website</BreadcrumbItem>
    </Breadcrumb>,
  );
  expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
  expect(screen.getAllByRole('listitem')).toHaveLength(2);
  expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects');
  expect(screen.getByText('Website')).toHaveAttribute('aria-current', 'page');
  expect(screen.queryByRole('link', { name: 'Website' })).not.toBeInTheDocument();
});

it('renders the link of a router', () => {
  render(
    <Breadcrumb>
      <BreadcrumbItem
        link={{ children: (RouterLink, props) => <RouterLink {...props} href="/routed" /> }}
      >
        Projects
      </BreadcrumbItem>
    </Breadcrumb>,
  );
  expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/routed');
});
