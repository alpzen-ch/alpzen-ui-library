import { act, render } from '@testing-library/react';
import { createRef } from 'react';
import type { ComponentType, ReactNode, Ref } from 'react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as library from '../index.js';

// Rules that hold for every component, so that they all work in the same way.

interface Example {
  props?: Record<string, unknown>;
  /** What the component needs around it. */
  wrap?: (element: ReactNode) => ReactNode;
}

const { Accordion, AccordionItem, Dialog, Menu, Popover, TabList } = library;
const inDialog = { wrap: (element) => <Dialog defaultOpen>{element}</Dialog> } satisfies Example;
const inMenu = { wrap: (element) => <Menu defaultOpen>{element}</Menu> } satisfies Example;
const inTable = (Row: 'thead' | 'tbody', cell: boolean) =>
  ({
    wrap: (element) => (
      <table>
        <Row>{cell ? <tr>{element}</tr> : element}</Row>
      </table>
    ),
  }) satisfies Example;
const directlyInTable = { wrap: (element) => <table>{element}</table> } satisfies Example;

const examples: Record<string, Example> = {
  Accordion: {},
  AccordionHeader: {
    wrap: (element) => (
      <Accordion>
        <AccordionItem value="a">{element}</AccordionItem>
      </Accordion>
    ),
  },
  AccordionItem: { props: { value: 'a' }, wrap: (element) => <Accordion>{element}</Accordion> },
  AccordionPanel: {
    wrap: (element) => (
      <Accordion defaultOpenItems={['a']}>
        <AccordionItem value="a">{element}</AccordionItem>
      </Accordion>
    ),
  },
  AlpzenProvider: {},
  Avatar: { props: { name: 'Anna Keller' } },
  Badge: {},
  Breadcrumb: {},
  BreadcrumbItem: { wrap: (element) => <ol>{element}</ol> },
  Button: {},
  Card: {},
  CardFooter: {},
  CardHeader: {},
  Checkbox: {},
  DialogActions: inDialog,
  DialogBody: inDialog,
  DialogContent: inDialog,
  DialogSurface: inDialog,
  DialogTitle: inDialog,
  Divider: {},
  Field: {},
  Input: {},
  Link: { props: { href: '/' } },
  MenuDivider: inMenu,
  MenuGroup: inMenu,
  MenuItem: inMenu,
  MenuPopover: inMenu,
  MessageBar: {},
  PopoverSurface: { wrap: (element) => <Popover defaultOpen>{element}</Popover> },
  ProgressBar: {},
  Radio: { props: { value: 'a' } },
  RadioGroup: {},
  Select: {},
  Skeleton: {},
  SkeletonItem: {},
  Spinner: {},
  Switch: {},
  Tab: { props: { value: 'a' }, wrap: (element) => <TabList>{element}</TabList> },
  TabList: {},
  Table: {},
  TableBody: directlyInTable,
  TableCell: inTable('tbody', true),
  TableHeader: directlyInTable,
  TableHeaderCell: inTable('thead', true),
  TableRow: inTable('tbody', false),
  Textarea: {},
  Toast: { props: { title: 'Saved' } },
};

const forwardRefType = Symbol.for('react.forward_ref');
const components = Object.entries(library).filter(
  ([, value]) => (value as { $$typeof?: symbol }).$$typeof === forwardRefType,
) as unknown as [string, ComponentType<Record<string, unknown>>][];

it('covers every component', () => {
  expect(components.map(([name]) => name).sort()).toEqual(Object.keys(examples).sort());
});

afterEach(() => void vi.restoreAllMocks());

describe.each(components)('%s', (name, Component) => {
  const { props, wrap = (element: ReactNode) => element } = examples[name] ?? {};
  const create = (extra: Record<string, unknown> = {}) => (
    <>{wrap(<Component {...props} {...extra} />)}</>
  );

  it('forwards the ref, class name, style and native props', () => {
    const ref: Ref<HTMLElement> & { current: HTMLElement | null } = createRef<HTMLElement>();
    const { container } = render(
      create({ ref, className: 'custom', style: { opacity: 0.5 }, 'data-custom': 'yes' }),
    );
    expect(ref.current).toBeInstanceOf(HTMLElement);
    const styled = container.querySelector<HTMLElement>('.custom')!;
    expect(styled).toHaveStyle({ opacity: 0.5 });
    expect(container.querySelector('[data-custom=yes]')).toBeInTheDocument();
    // The stable class that consumers can use as a selector.
    expect(styled).toHaveClass(`alp-${name}`);
  });

  it('renders on the server and hydrates without a warning', async () => {
    const onError = vi.spyOn(console, 'error').mockImplementation(() => {});
    const container = document.createElement('div');
    document.body.append(container);
    container.innerHTML = renderToString(create());
    const onRecoverableError = vi.fn();
    render(create(), { container, hydrate: true, onRecoverableError });
    // Positioning finishes a moment later.
    await act(async () => {});
    expect(onRecoverableError.mock.calls).toEqual([]);
    expect(onError.mock.calls).toEqual([]);
  });
});
