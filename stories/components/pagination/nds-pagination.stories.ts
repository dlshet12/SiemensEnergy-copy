import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/pagination';

const meta: Meta = {
  title: 'Components/Pagination',
  component: 'nds-pagination',
  args: {
    total: 14,
    value: 1,
    size: 'medium',
    disabled: false
  },
  argTypes: {
    total: { control: 'number' },
    value: { control: 'number' },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    disabled: { control: 'boolean' }
  }
};

export default meta;

type Story = StoryObj<{
  total: number;
  value: number;
  size: 'small' | 'medium' | 'large';
  disabled: boolean;
}>;

function createPagination(args: {
  total?: number;
  value?: number;
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
}) {
  const el = document.createElement('nds-pagination');
  el.setAttribute('total', String(args.total ?? 14));
  el.setAttribute('value', String(args.value ?? 1));
  if (args.size) el.setAttribute('size', args.size);
  if (args.disabled) el.setAttribute('disabled', '');
  return el;
}

function createDarkPanel() {
  const panel = document.createElement('div');
  panel.setAttribute('data-theme', 'dark');
  // panel.style.cssText = 'padding: 32px; background: #0D0D0D; border-radius: 12px; display: flex; justify-content: center;';
  return panel;
}

function createSectionTitle(text: string) {
  const title = document.createElement('div');
  title.textContent = text;
  title.style.cssText = 'font-size: 14px; color: #f5f5f5; text-align: center;';
  return title;
}

export const Playground: Story = {
  render: (args) => {
    const root = createDarkPanel();
    root.appendChild(createPagination(args));
    return root;
  }
};

export const Default: Story = {
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createPagination({ total: 10, value: 2 }));
    return root;
  }
};

export const WithTruncation: Story = {
  render: () => {
    const root = createDarkPanel();
    const stack = document.createElement('div');
    stack.style.cssText = 'display: grid; gap: 18px; justify-items: center;';

    const note = document.createElement('div');
    note.textContent = 'Truncation with total > 7';
    note.style.cssText = 'font-size: 14px; color: #d4d4d8;';
    stack.appendChild(note);
    stack.appendChild(createPagination({ total: 10, value: 6 }));
    root.appendChild(stack);
    return root;
  }
};

export const Sizes: Story = {
  render: () => {
    const root = createDarkPanel();
    const stack = document.createElement('div');
    stack.style.cssText = 'display: grid; gap: 22px; justify-items: center;';

    const sizes: Array<{ label: string; size: 'small' | 'medium' | 'large' }> = [
      { label: 'Small', size: 'small' },
      { label: 'Medium (default)', size: 'medium' },
      { label: 'Large', size: 'large' }
    ];

    sizes.forEach((item) => {
      const section = document.createElement('div');
      section.style.cssText = 'display: grid; gap: 10px; justify-items: center;';
      section.appendChild(createSectionTitle(item.label));
      section.appendChild(createPagination({ total: 10, value: 2, size: item.size }));
      stack.appendChild(section);
    });

    root.appendChild(stack);
    return root;
  }
};

export const Disabled: Story = {
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createPagination({ total: 10, value: 6, disabled: true }));
    return root;
  }
};
