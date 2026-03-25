import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/action-bar';

type ActionBarItem = {
  label: string;
};

const meta: Meta = {
  title: 'Components/ActionBar',
  component: 'nds-action-bar',
  args: {
    items: [{ label: 'Label' }, { label: 'Label' }],
    isIcon: true,
    iconPosition: 'right'
  },
  argTypes: {
    items: { control: 'object' },
    isIcon: { control: 'boolean' },
    iconPosition: { control: 'select', options: ['left', 'right', 'icon-only'] }
  }
};

export default meta;

type Story = StoryObj<{
  items: ActionBarItem[];
  isIcon: boolean;
  iconPosition: 'left' | 'right' | 'icon-only';
}>;

function createActionBar(args: {
  items?: ActionBarItem[];
  isIcon?: boolean;
  iconPosition?: 'left' | 'right' | 'icon-only';
}) {
  const el = document.createElement('nds-action-bar');
  el.setAttribute('items', JSON.stringify(args.items ?? [{ label: 'Label' }, { label: 'Label' }]));
  el.setAttribute('is-icon', String(args.isIcon ?? true));
  el.setAttribute('icon-position', args.iconPosition ?? 'right');
  return el;
}

function createDarkPanel() {
  const panel = document.createElement('div');
  panel.setAttribute('data-theme', 'dark');
  panel.style.cssText = 'padding: 28px; background: #0D0D0D; border-radius: 12px; display: flex; justify-content: center;';
  return panel;
}

function createItems(count: number) {
  return Array.from({ length: count }, () => ({ label: 'Label' }));
}

export const Playground: Story = {
  render: (args) => {
    const root = createDarkPanel();
    root.appendChild(createActionBar(args));
    return root;
  }
};

export const TwoItems: Story = {
  name: 'Two Items',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createActionBar({ items: createItems(2), isIcon: true, iconPosition: 'right' }));
    return root;
  }
};

export const ThreeItems: Story = {
  name: 'Three Items',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createActionBar({ items: createItems(3), isIcon: true, iconPosition: 'right' }));
    return root;
  }
};

export const FourItems: Story = {
  name: 'Four Items',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createActionBar({ items: createItems(4), isIcon: true, iconPosition: 'right' }));
    return root;
  }
};

export const FiveItems: Story = {
  name: 'Five Items',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createActionBar({ items: createItems(5), isIcon: true, iconPosition: 'right' }));
    return root;
  }
};

export const SixItems: Story = {
  name: 'Six Items',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createActionBar({ items: createItems(6), isIcon: true, iconPosition: 'right' }));
    return root;
  }
};
