import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/chip';
import '../../../packages/components/src/badge';

const meta: Meta = {
  title: 'Components/Chip',
  component: 'nds-chip',
  args: {
    label: 'Label',
    variant: 'closable',
    state: 'default',
    size: 'medium',
    numberBadgeCount: '1',
    numberBadgeVariant: 'default',
    href: 'https://example.com'
  },
  argTypes: {
    label: { control: 'text' },
    variant: { control: 'select', options: ['basic', 'closable', 'filter', 'link', 'avatar', 'numberBadge'] },
    state: { control: 'select', options: ['default', 'hover', 'selected', 'error', 'info'] },
    size: { control: 'select', options: ['small', 'medium'] },
    numberBadgeCount: { control: 'text' },
    numberBadgeVariant: { control: 'select', options: ['default', 'warning', 'success', 'critical'] },
    href: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<{
  label: string;
  variant: 'basic' | 'closable' | 'filter' | 'link' | 'avatar' | 'numberBadge';
  state: 'default' | 'hover' | 'selected' | 'error' | 'info';
  size: 'small' | 'medium';
  numberBadgeCount: string;
  numberBadgeVariant: 'default' | 'warning' | 'success' | 'critical';
  href: string;
}>;

function createChip(args: {
  label?: string;
  variant?: 'basic' | 'closable' | 'filter' | 'link' | 'avatar' | 'numberBadge' | 'avatarClosable';
  state?: 'default' | 'hover' | 'selected' | 'error' | 'info';
  size?: 'small' | 'medium';
  numberBadgeCount?: string;
  numberBadgeVariant?: 'default' | 'warning' | 'success' | 'critical';
  href?: string;
}) {
  const el = document.createElement('nds-chip');
  if (args.label) el.setAttribute('label', args.label);
  if (args.variant) {
    const variant =
      args.variant === 'numberBadge'
        ? 'number-badge'
        : args.variant === 'avatarClosable'
          ? 'avatar-closable'
          : args.variant;
    el.setAttribute('variant', variant);
  }
  if (args.state) el.setAttribute('state', args.state);
  if (args.size) el.setAttribute('size', args.size);
  if (args.numberBadgeCount) el.setAttribute('number-badge-count', args.numberBadgeCount);
  if (args.numberBadgeVariant) el.setAttribute('number-badge-variant', args.numberBadgeVariant);
  if (args.href) el.setAttribute('href', args.href);
  return el;
}

function createStandaloneBadge(args: {
  label: string;
  variant: 'default' | 'warning' | 'success' | 'critical';
}) {
  const el = document.createElement('nds-badge');
  el.setAttribute('label', args.label);
  el.setAttribute('variant', args.variant);
  el.setAttribute('type', 'filled');
  el.setAttribute('size', 'small');
  return el;
}

function createDarkPanel() {
  const panel = document.createElement('div');
  panel.setAttribute('data-theme', 'dark');
  panel.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px;';
  return panel;
}

function sectionTitle(text: string) {
  const title = document.createElement('div');
  title.textContent = text;
  title.style.cssText = 'font-size: 16px; font-weight: 600; color: #f5f5f5;';
  return title;
}

export const Playground: Story = {
  render: (args) => {
    const root = createDarkPanel();
    root.style.display = 'flex';
    root.style.justifyContent = 'center';
    root.appendChild(createChip(args));
    return root;
  }
};

export const Variants: Story = {
  render: () => {
    const root = createDarkPanel();
    const stack = document.createElement('div');
    stack.style.cssText = 'display: grid; gap: 24px;';

    const variants = [
      { title: 'Basic', chip: createChip({ label: 'Label', variant: 'basic' }) },
      { title: 'Closable', chip: createChip({ label: 'Label', variant: 'closable' }) },
      { title: 'Filter', chip: createChip({ label: 'Label', variant: 'filter' }) },
      { title: 'Link', chip: createChip({ label: 'Label', variant: 'link', href: 'https://example.com', state: 'info' }) },
      { title: 'Avatar', chip: createChip({ label: 'Label', variant: 'avatar' }) }
    ];

    variants.forEach((item) => {
      const section = document.createElement('div');
      section.style.cssText = 'display: grid; gap: 12px;';
      section.appendChild(sectionTitle(item.title));

      if (item.chip) {
        section.appendChild(item.chip);
      }

      stack.appendChild(section);
    });

    root.appendChild(stack);
    return root;
  }
};

export const States: Story = {
  render: () => {
    const root = createDarkPanel();
    const stack = document.createElement('div');
    stack.style.cssText = 'display: grid; gap: 22px;';

    const stateRows = [
      { title: 'Closable', variant: 'closable' as const },
      { title: 'Filter', variant: 'filter' as const },
      { title: 'Profile', variant: 'avatar' as const },
      { title: 'Closable with Profile', variant: 'avatar-closable' as const },
      { title: 'Number Badge', variant: 'numberBadge' as const },
      { title: 'Link', variant: 'link' as const }
    ];

    const states: Array<{ state: 'default' | 'hover' | 'selected' | 'error' | 'info'; label: string }> = [
      { state: 'default', label: 'Label' },
      { state: 'hover', label: 'Label' },
      { state: 'selected', label: 'Label' },
      { state: 'error', label: 'Label' },
      { state: 'info', label: 'Label' }
    ];

    stateRows.forEach((row) => {
      const wrapper = document.createElement('div');
      wrapper.style.cssText = 'display: grid; grid-template-columns: 160px 1fr; gap: 18px; align-items: center;';

      const title = document.createElement('div');
      title.textContent = row.title;
      title.style.cssText = 'font-size: 14px; color: #bdbdbd;';
      wrapper.appendChild(title);

      const chipRow = document.createElement('div');
      chipRow.style.cssText = 'display: flex; flex-wrap: wrap; gap: 12px;';

      states.forEach((item) => {
        if (row.variant === 'avatar-closable') {
          chipRow.appendChild(
            createChip({
              label: item.label,
              variant: 'avatarClosable',
              state: item.state
            })
          );
          return;
        }

        chipRow.appendChild(
          createChip({
            label: item.label,
            variant: row.variant === 'avatar' ? 'avatar' : row.variant,
            state: item.state,
            numberBadgeCount: row.variant === 'numberBadge' ? '1' : undefined,
            numberBadgeVariant:
              item.state === 'error'
                ? 'critical'
                : item.state === 'selected'
                  ? 'warning'
                  : item.state === 'info'
                    ? 'success'
                    : 'default',
            href: row.variant === 'link' ? 'https://example.com' : undefined
          })
        );
      });

      wrapper.appendChild(chipRow);
      stack.appendChild(wrapper);
    });

    root.appendChild(stack);
    return root;
  }
};

export const NumberBadges: Story = {
  render: () => {
    const root = createDarkPanel();
    const row = document.createElement('div');
    row.style.cssText = 'display: grid; grid-template-columns: repeat(5, max-content); gap: 12px 14px; justify-content: center;';

    const variants: Array<{ count: string; variant: 'warning' | 'success' | 'critical' | 'default' }> = [
      { count: '1', variant: 'warning' },
      { count: '1', variant: 'success' },
      { count: '1', variant: 'default' },
      { count: '1', variant: 'success' },
      { count: '1', variant: 'critical' },
      { count: '+2', variant: 'warning' },
      { count: '+2', variant: 'success' },
      { count: '+2', variant: 'default' },
      { count: '+2', variant: 'success' },
      { count: '+2', variant: 'critical' }
    ];

    variants.forEach((item) => {
      row.appendChild(createStandaloneBadge({ label: item.count, variant: item.variant }));
    });

    root.appendChild(row);
    return root;
  }
};
