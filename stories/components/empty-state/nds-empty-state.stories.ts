import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/empty-state';

const meta: Meta = {
  title: 'Components/EmptyState',
  component: 'nds-empty-state',
  args: {
    icon: 'folder',
    description: 'No data to display.',
    primaryLabel: '',
    secondaryLabel: '',
    size: 'medium'
  },
  argTypes: {
    icon: { control: 'text' },
    description: { control: 'text' },
    primaryLabel: { control: 'text' },
    secondaryLabel: { control: 'text' },
    size: { control: 'select', options: ['small', 'medium', 'large'] }
  }
};

export default meta;

type Story = StoryObj<{
  icon: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
  size: 'small' | 'medium' | 'large';
}>;

function createEmptyState(args: {
  icon?: string;
  description?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  size?: 'small' | 'medium' | 'large';
}) {
  const el = document.createElement('nds-empty-state');
  if (args.icon) el.setAttribute('icon', args.icon);
  if (args.description) el.setAttribute('description', args.description);
  if (args.primaryLabel) el.setAttribute('primary-label', args.primaryLabel);
  if (args.secondaryLabel) el.setAttribute('secondary-label', args.secondaryLabel);
  if (args.size) el.setAttribute('size', args.size);
  return el;
}

function createDarkPanel() {
  const panel = document.createElement('div');
  panel.setAttribute('data-theme', 'dark');
  // panel.style.cssText = 'padding: 36px; background: #0D0D0D; border-radius: 12px;';
  return panel;
}

function centeredPanel() {
  const panel = createDarkPanel();
  panel.style.display = 'flex';
  panel.style.justifyContent = 'center';
  return panel;
}

export const Default: Story = {
  render: () => {
    const root = centeredPanel();
    root.appendChild(createEmptyState({ icon: 'folder', description: 'No data to display.', size: 'medium' }));
    return root;
  }
};

export const WithButton: Story = {
  render: () => {
    const root = centeredPanel();
    root.appendChild(createEmptyState({ icon: 'folder', description: 'No data to display.', primaryLabel: 'Button', size: 'medium' }));
    return root;
  }
};

export const Small: Story = {
  render: () => {
    const root = centeredPanel();
    root.appendChild(createEmptyState({ icon: 'folder', description: 'No data to display.', size: 'small' }));
    return root;
  }
};

export const Large: Story = {
  render: () => {
    const root = centeredPanel();
    root.appendChild(createEmptyState({ icon: 'folder', description: 'No data to display.', size: 'large' }));
    return root;
  }
};

export const WithActions: Story = {
  render: () => {
    const root = centeredPanel();
    root.appendChild(
      createEmptyState({
        icon: 'folder',
        description: 'No data to display.',
        primaryLabel: 'Button',
        secondaryLabel: 'Learn More',
        size: 'medium'
      })
    );
    return root;
  }
};

export const MultipleEmptyStates: Story = {
  render: () => {
    const root = createDarkPanel();
    const stack = document.createElement('div');
    stack.style.cssText = 'display: grid; gap: 34px; justify-items: center;';
    stack.appendChild(createEmptyState({ icon: 'folder', description: 'No data to display.', size: 'small' }));
    stack.appendChild(createEmptyState({ icon: 'folder', description: 'No data to display.', primaryLabel: 'Button', size: 'small' }));
    stack.appendChild(createEmptyState({ icon: 'folder', description: 'No data to display.', size: 'small' }));
    root.appendChild(stack);
    return root;
  }
};

export const DifferentIcons: Story = {
  render: () => {
    const root = createDarkPanel();
    const stack = document.createElement('div');
    stack.style.cssText = 'display: grid; gap: 34px; justify-items: center;';
    stack.appendChild(createEmptyState({ icon: 'folder', description: 'No data to display.', size: 'small' }));
    stack.appendChild(createEmptyState({ icon: 'chat_bubble_outline', description: 'No messages found.', size: 'small' }));
    stack.appendChild(createEmptyState({ icon: 'manage_search', description: 'No search results.', size: 'small' }));
    root.appendChild(stack);
    return root;
  }
};
