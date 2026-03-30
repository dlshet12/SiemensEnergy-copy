import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/activity-indicator';

const meta: Meta = {
  title: 'Components/ActivityIndicator',
  component: 'nds-activity-indicator',
  args: {
    size: 'medium',
    label: ''
  },
  argTypes: {
    size: { control: 'select', options: ['small', 'medium', 'large', 'xlarge'] },
    label: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<{
  size: 'small' | 'medium' | 'large' | 'xlarge';
  label: string;
}>;

function createIndicator(args: { size?: 'small' | 'medium' | 'large' | 'xlarge'; label?: string }) {
  const el = document.createElement('nds-activity-indicator');
  if (args.size) el.setAttribute('size', args.size);
  if (args.label) {
    el.setAttribute('label', args.label);
  } else {
    el.removeAttribute('label');
  }
  return el;
}

const SIZE_ROWS: { size: 'small' | 'medium' | 'large' | 'xlarge'; label: string }[] = [
  { size: 'xlarge', label: 'Loading..' },
  { size: 'large', label: 'Loading..' },
  { size: 'medium', label: 'Loading..' },
  { size: 'small', label: 'Loading..' }
];

export const Playground: Story = {
  render: (args) => {
    const root = document.createElement('div');
    root.setAttribute('data-theme', 'dark');
    // root.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px; display: flex; justify-content: center;';
    root.appendChild(createIndicator(args));
    return root;
  }
};

export const Default: Story = {
  args: {
    size: 'medium',
    label: ''
  },
  render: (args) => {
    const root = document.createElement('div');
    root.setAttribute('data-theme', 'dark');
    root.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px; display: flex; justify-content: center;';
    root.appendChild(createIndicator(args));
    return root;
  }
};

export const ActivityIndicator: Story = {
  render: () => {
    const root = document.createElement('div');
    root.setAttribute('data-theme', 'dark');
    root.style.cssText =
      'font-family: var(--font-family-base, \'DM Sans\'), system-ui, sans-serif; color: #f5f5f5; padding: 24px; background: #0D0D0D; border-radius: 12px; border: 2px dashed rgba(145, 120, 255, 0.55);';

    const heading = document.createElement('div');
    heading.textContent = 'Activity indicator';
    heading.style.cssText = 'font-size: 14px; font-weight: 600; margin-bottom: 16px;';
    root.appendChild(heading);

    const grid = document.createElement('div');
    grid.style.cssText =
      'display: grid; grid-template-columns: 130px repeat(4, minmax(92px, max-content)); gap: 24px 30px; align-items: center; justify-content: center;';

    const corner = document.createElement('div');
    corner.textContent = '';
    grid.appendChild(corner);

    SIZE_ROWS.forEach((item) => {
      const header = document.createElement('div');
      header.textContent =
        item.size === 'xlarge' ? 'X-Large' : item.size.charAt(0).toUpperCase() + item.size.slice(1);
      header.style.cssText = 'font-size: 14px; color: #f5f5f5; text-align: center;';
      grid.appendChild(header);
    });

    const withoutTextLabel = document.createElement('div');
    withoutTextLabel.textContent = 'Without text';
    withoutTextLabel.style.cssText = 'font-size: 14px; color: #f5f5f5;';
    grid.appendChild(withoutTextLabel);

    SIZE_ROWS.forEach((item) => {
      const cell = document.createElement('div');
      cell.style.cssText = 'display: grid; justify-items: center; min-width: 72px;';
      cell.appendChild(createIndicator({ size: item.size }));
      grid.appendChild(cell);
    });

    const withTextLabel = document.createElement('div');
    withTextLabel.textContent = 'With text';
    withTextLabel.style.cssText = 'font-size: 14px; color: #f5f5f5;';
    grid.appendChild(withTextLabel);

    SIZE_ROWS.forEach((item) => {
      const cell = document.createElement('div');
      cell.style.cssText = 'display: grid; justify-items: center; gap: 10px; min-width: 72px;';
      cell.appendChild(createIndicator({ size: item.size, label: item.label }));
      grid.appendChild(cell);
    });

    root.appendChild(grid);
    return root;
  }
};
