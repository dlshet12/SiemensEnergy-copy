import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/badge';

const meta: Meta = {
  title: 'Components/Badge',
  component: 'nds-badge',
  args: {
    variant: 'success',
    type: 'filled',
    size: 'medium',
    label: 'Success',
    count: '',
    notificationSize: '1digit-medium'
  },
  argTypes: {
    variant: { control: 'select', options: ['success', 'error', 'default', 'processing', 'warning', 'warning-disabled'] },
    type: { control: 'select', options: ['filled', 'dot', 'horizontal-line', 'vertical-line'] },
    size: { control: 'select', options: ['medium', 'small'] },
    label: { control: 'text' },
    count: { control: 'text' },
    notificationSize: { control: 'select', options: ['1digit-medium', '2digit-medium', '1digit-small', '2digit-small'] }
  }
};

export default meta;

type Story = StoryObj<{
  variant: 'success' | 'error' | 'default' | 'processing' | 'warning' | 'warning-disabled';
  type: 'filled' | 'dot' | 'horizontal-line' | 'vertical-line';
  size: 'medium' | 'small';
  label: string;
  count: string;
  notificationSize: '1digit-medium' | '2digit-medium' | '1digit-small' | '2digit-small';
}>;

function createBadge(args: {
  variant?: 'success' | 'error' | 'default' | 'processing' | 'warning' | 'warning-disabled';
  type?: 'filled' | 'dot' | 'horizontal-line' | 'vertical-line';
  size?: 'medium' | 'small';
  label?: string;
  count?: string;
  notificationSize?: '1digit-medium' | '2digit-medium' | '1digit-small' | '2digit-small';
}) {
  const el = document.createElement('nds-badge');
  if (args.variant) el.setAttribute('variant', args.variant);
  if (args.type) el.setAttribute('type', args.type);
  if (args.size) el.setAttribute('size', args.size);
  if (args.label) el.setAttribute('label', args.label);
  if (args.count) el.setAttribute('count', args.count);
  if (args.notificationSize) el.setAttribute('notification-size', args.notificationSize);
  return el;
}

function createDarkPanel() {
  const panel = document.createElement('div');
  panel.setAttribute('data-theme', 'dark');
  // panel.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px;';
  return panel;
}

export const Playground: Story = {
  render: (args) => {
    const root = createDarkPanel();
    root.style.display = 'flex';
    root.style.justifyContent = 'center';
    root.appendChild(createBadge(args));
    return root;
  }
};

export const Variants: Story = {
  render: () => {
    const root = createDarkPanel();
    const stack = document.createElement('div');
    stack.style.cssText = 'display: grid; gap: 24px;';

    const variantRows = [
      { title: 'Filled', type: 'filled' as const },
      { title: 'Dot', type: 'dot' as const },
      { title: 'HorizontalLine', type: 'horizontal-line' as const },
      { title: 'VerticalLine', type: 'vertical-line' as const }
    ];

    const variants: Array<{ variant: 'success' | 'error' | 'default' | 'processing' | 'warning' | 'warning-disabled'; label: string }> = [
      { variant: 'success', label: 'Success' },
      { variant: 'error', label: 'Error' },
      { variant: 'default', label: 'Default' },
      { variant: 'processing', label: 'Processing' },
      { variant: 'warning', label: 'Warning' },
      { variant: 'warning-disabled', label: 'Warning' }
    ];

    variantRows.forEach((row) => {
      const section = document.createElement('div');
      section.style.cssText = 'display: grid; gap: 14px;';

      const title = document.createElement('div');
      title.textContent = row.title;
      title.style.cssText = 'font-size: 16px; font-weight: 600; color: #f5f5f5;';
      section.appendChild(title);

      const badges = document.createElement('div');
      badges.style.cssText = 'display: flex; flex-wrap: wrap; gap: 12px 16px; align-items: center;';

      variants.forEach((item) => {
        badges.appendChild(createBadge({ variant: item.variant, type: row.type, size: 'medium', label: item.label }));
      });

      section.appendChild(badges);
      stack.appendChild(section);
    });

    root.appendChild(stack);
    return root;
  }
};

export const NotificationCount: Story = {
  render: () => {
    const root = createDarkPanel();
    const stack = document.createElement('div');
    stack.style.cssText = 'display: grid; gap: 14px; justify-items: center;';

    const rows = [
      { count: '99+', size: '2digit-medium' as const },
      { count: '99', size: '2digit-small' as const },
      { count: '9', size: '1digit-medium' as const },
      { count: '9', size: '1digit-small' as const }
    ];

    rows.forEach((row) => {
      stack.appendChild(createBadge({ count: row.count, notificationSize: row.size }));
    });

    root.appendChild(stack);
    return root;
  }
};
