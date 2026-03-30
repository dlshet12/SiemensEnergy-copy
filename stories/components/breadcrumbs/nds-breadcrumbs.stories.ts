import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/breadcrumbs';

type BreadcrumbItem = {
  label: string;
  href?: string;
};

const PLAYGROUND_ITEMS: BreadcrumbItem[] = [
  { label: 'Item 1', href: '#' },
  { label: 'Item 2', href: '#' },
  { label: 'Item 3', href: '#' },
  { label: 'Item 4' }
];

const GROUP_ITEMS: BreadcrumbItem[] = [
  { label: 'Home', href: '#' },
  { label: 'Item 2', href: '#' },
  { label: 'Item 3', href: '#' },
  { label: 'Item 4', href: '#' },
  { label: 'Item 5', href: '#' },
  { label: 'Item 6' }
];

const EIGHT_ITEMS: BreadcrumbItem[] = [
  { label: 'Item 1', href: '#' },
  { label: 'Item 2', href: '#' },
  { label: 'Item 3', href: '#' },
  { label: 'Item 4', href: '#' },
  { label: 'Item 5', href: '#' },
  { label: 'Item 6', href: '#' },
  { label: 'Item 7', href: '#' },
  { label: 'Item 8' }
];

const meta: Meta = {
  title: 'Components/Breadcrumbs',
  component: 'nds-breadcrumbs',
  args: {
    items: PLAYGROUND_ITEMS,
    maxVisibleItems: undefined,
    multiline: false
  },
  argTypes: {
    items: { control: 'object' },
    maxVisibleItems: { control: 'number' },
    multiline: { control: 'boolean' }
  }
};

export default meta;

type Story = StoryObj<{
  items: BreadcrumbItem[];
  maxVisibleItems?: number;
  multiline: boolean;
}>;

function createBreadcrumbs(args: {
  items?: BreadcrumbItem[];
  maxVisibleItems?: number;
  multiline?: boolean;
}) {
  const el = document.createElement('nds-breadcrumbs');
  el.setAttribute('items', JSON.stringify(args.items ?? PLAYGROUND_ITEMS));
  if (typeof args.maxVisibleItems === 'number') {
    el.setAttribute('max-visible-items', String(args.maxVisibleItems));
  }
  if (args.multiline) {
    el.setAttribute('multiline', '');
  }
  return el;
}

function createDarkPanel() {
  const panel = document.createElement('div');
  panel.setAttribute('data-theme', 'dark');
  // panel.style.cssText = 'padding: 32px; background: #0D0D0D; border-radius: 12px;';
  return panel;
}

export const Playground: Story = {
  render: (args) => {
    const root = createDarkPanel();
    root.appendChild(createBreadcrumbs(args));
    return root;
  }
};

export const Group: Story = {
  name: 'Group',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createBreadcrumbs({ items: GROUP_ITEMS }));
    return root;
  }
};

export const GroupWith8Items: Story = {
  name: 'Group with 8 items',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createBreadcrumbs({ items: EIGHT_ITEMS }));
    return root;
  }
};

export const OverflowGroup: Story = {
  name: 'Overflow Group',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createBreadcrumbs({ items: EIGHT_ITEMS, maxVisibleItems: 4 }));
    return root;
  }
};

export const MultiRowGroup: Story = {
  name: 'Multi-Row Group',
  render: () => {
    const root = createDarkPanel();
    const constrained = document.createElement('div');
    constrained.style.cssText = 'max-width: 640px;';
    constrained.appendChild(createBreadcrumbs({ items: EIGHT_ITEMS, multiline: true }));
    root.appendChild(constrained);

    return root;
  }
};
