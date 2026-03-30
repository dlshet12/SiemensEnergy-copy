import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/dropdown-menu';

type DropdownOption = {
  label: string;
  selected?: boolean;
  showCheckmark?: boolean;
  showIcon?: boolean;
  iconName?: string;
  focused?: boolean;
};

const meta: Meta = {
  title: 'Components/DropdownMenu',
  component: 'nds-dropdown-menu',
  args: {
    options: [{ label: 'Menu Option', selected: false, showCheckmark: false, showIcon: false }],
    showClearAll: false,
    simple: false,
    size: 'md'
  },
  argTypes: {
    options: { control: 'object' },
    showClearAll: { control: 'boolean' },
    simple: { control: 'boolean' },
    size: { control: 'select', options: ['sm', 'md', 'lg'] }
  }
};

export default meta;

type Story = StoryObj<{
  options: DropdownOption[];
  showClearAll: boolean;
  simple: boolean;
  size: 'sm' | 'md' | 'lg';
}>;

function createDropdownMenu(args?: {
  options?: DropdownOption[];
  showClearAll?: boolean;
  simple?: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const el = document.createElement('nds-dropdown-menu');
  if (args?.options) el.setAttribute('options', JSON.stringify(args.options));
  if (args?.showClearAll) el.setAttribute('show-clear-all', '');
  if (args?.simple) el.setAttribute('simple', '');
  if (args?.size) el.setAttribute('size', args.size);
  return el;
}

function createPanel(content: HTMLElement, centered = true) {
  const root = document.createElement('div');
  root.setAttribute('data-theme', 'dark');
  root.style.cssText = [
    'padding: 24px',
    'background: #0D0D0D',
    'border-radius: 12px',
    'display: flex',
    centered ? 'justify-content: center' : 'justify-content: flex-start'
  ].join('; ');
  root.appendChild(content);
  return root;
}

function optionSet(count = 8): DropdownOption[] {
  return Array.from({ length: count }, (_, index) => ({
    label: `Option ${index + 1}`,
    selected: index === 2 || index === 4,
    showCheckmark: true,
    showIcon: true,
    iconName: 'place',
    focused: index === 3
  }));
}

function simpleSet(): DropdownOption[] {
  return [
    { label: 'Home', showIcon: true, iconName: 'home', selected: true },
    { label: 'Profile', showIcon: true, iconName: 'place' },
    { label: 'Settings', showIcon: true, iconName: 'place' },
    { label: 'Search', showIcon: true, iconName: 'search' },
    { label: 'Favorites', showIcon: true, iconName: 'place' },
    { label: 'Notifications', showIcon: true, iconName: 'place' }
  ];
}

export const Docs: Story = {
  render: (args) => createPanel(createDropdownMenu(args))
};

export const Option: Story = {
  render: () =>
    createPanel(
      createDropdownMenu({
        options: [{ label: 'Menu Option', selected: false, showCheckmark: false, showIcon: false }],
        size: 'md'
      })
    )
};

export const WithoutClearAll: Story = {
  render: () =>
    createPanel(
      createDropdownMenu({
        options: optionSet(),
        size: 'md'
      })
    )
};

export const WithClearAll: Story = {
  render: () =>
    createPanel(
      createDropdownMenu({
        options: optionSet(),
        showClearAll: true,
        size: 'md'
      })
    )
};

export const SimpleOptions: Story = {
  render: () =>
    createPanel(
      createDropdownMenu({
        options: simpleSet(),
        simple: true,
        size: 'md'
      })
    )
};

export const SizeVariants: Story = {
  render: () => {
    const root = document.createElement('div');
    root.setAttribute('data-theme', 'dark');
    root.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px;';

    const row = document.createElement('div');
    row.style.cssText = 'display: flex; flex-wrap: wrap; gap: 24px;';

    row.appendChild(
      createDropdownMenu({
        options: optionSet(9),
        showClearAll: true,
        size: 'sm'
      })
    );
    row.appendChild(
      createDropdownMenu({
        options: optionSet(9),
        showClearAll: true,
        size: 'md'
      })
    );

    root.appendChild(row);
    return root;
  }
};
