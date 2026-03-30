import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/progress-bar';

const meta: Meta = {
  title: 'Components/ProgressBar',
  component: 'nds-progress-bar',
  args: {
    value: 50,
    loadingText: 'Loading, please wait...',
    showPercentage: true,
    max: 100
  },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    loadingText: { control: 'text' },
    showPercentage: { control: 'boolean' },
    max: { control: 'number' }
  }
};

export default meta;

type Story = StoryObj<{
  value: number;
  loadingText: string;
  showPercentage: boolean;
  max: number;
}>;

function createProgressBar(args: {
  value?: number;
  loadingText?: string;
  showPercentage?: boolean;
  max?: number;
}) {
  const el = document.createElement('nds-progress-bar');
  if (typeof args.value === 'number') el.setAttribute('value', String(args.value));
  if (args.loadingText) el.setAttribute('loading-text', args.loadingText);
  if (typeof args.showPercentage === 'boolean') el.setAttribute('show-percentage', String(args.showPercentage));
  if (typeof args.max === 'number') el.setAttribute('max', String(args.max));
  return el;
}

function createDarkPanel() {
  const panel = document.createElement('div');
  panel.setAttribute('data-theme', 'dark');
  // panel.style.cssText = 'padding: 36px; background: #0D0D0D; border-radius: 12px; display: flex; justify-content: center;';
  return panel;
}

function createStackPanel() {
  const panel = createDarkPanel();
  panel.style.display = 'block';
  return panel;
}

function addRow(root: HTMLElement, label: string, value: number, options?: { loadingText?: string; showPercentage?: boolean }) {
  const section = document.createElement('div');
  section.style.cssText = 'display: grid; gap: 10px;';

  const title = document.createElement('div');
  title.textContent = label;
  title.style.cssText = 'font-size: 14px; color: #d4d4d8;';
  section.appendChild(title);

  section.appendChild(
    createProgressBar({
      value,
      loadingText: options?.loadingText ?? 'Loading, please wait...',
      showPercentage: options?.showPercentage ?? true,
      max: 100
    })
  );

  root.appendChild(section);
}

export const Playground: Story = {
  render: (args) => {
    const root = createDarkPanel();
    root.appendChild(createProgressBar(args));
    return root;
  }
};

export const Default: Story = {
  render: () => {
    const root = createStackPanel();
    const stack = document.createElement('div');
    stack.style.cssText = 'display: grid; gap: 18px;';

    addRow(stack, '0% - Initial state', 0);
    addRow(stack, '25% - In progress', 25);
    addRow(stack, '50% - Halfway', 50);
    addRow(stack, '75% - Almost complete', 75);
    addRow(stack, '100% - Complete', 100);

    root.appendChild(stack);
    return root;
  }
};

export const TenPercent: Story = {
  name: 'Ten Percent',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createProgressBar({ value: 10, loadingText: 'Loading, please wait...', showPercentage: true, max: 100 }));
    return root;
  }
};

export const TwentyPercent: Story = {
  name: 'Twenty Percent',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createProgressBar({ value: 20, loadingText: 'Loading, please wait...', showPercentage: true, max: 100 }));
    return root;
  }
};

export const ThirtyPercent: Story = {
  name: 'Thirty Percent',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createProgressBar({ value: 30, loadingText: 'Loading, please wait...', showPercentage: true, max: 100 }));
    return root;
  }
};

export const FortyPercent: Story = {
  name: 'Forty Percent',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createProgressBar({ value: 40, loadingText: 'Loading, please wait...', showPercentage: true, max: 100 }));
    return root;
  }
};

export const FiftyPercent: Story = {
  name: 'Fifty Percent',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createProgressBar({ value: 50, loadingText: 'Loading, please wait...', showPercentage: true, max: 100 }));
    return root;
  }
};

export const SeventyFivePercent: Story = {
  name: 'Seventy Five Percent',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createProgressBar({ value: 75, loadingText: 'Loading, please wait...', showPercentage: true, max: 100 }));
    return root;
  }
};

export const OneHundredPercent: Story = {
  name: 'One Hundred Percent',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createProgressBar({ value: 100, loadingText: 'Loading, please wait...', showPercentage: true, max: 100 }));
    return root;
  }
};

export const WithoutPercentage: Story = {
  name: 'Without Percentage',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createProgressBar({ value: 45, loadingText: 'Loading, please wait...', showPercentage: false, max: 100 }));
    return root;
  }
};

export const CustomText: Story = {
  name: 'Custom Text',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createProgressBar({ value: 60, loadingText: 'Processing your request...', showPercentage: true, max: 100 }));
    return root;
  }
};

export const MultipleProgressBars: Story = {
  name: 'Multiple Progress Bars',
  render: () => {
    const root = createStackPanel();
    const stack = document.createElement('div');
    stack.style.cssText = 'display: grid; gap: 14px;';
    [0, 10, 20, 30].forEach((value) => {
      stack.appendChild(createProgressBar({ value, loadingText: 'Loading, please wait...', showPercentage: true, max: 100 }));
    });
    root.appendChild(stack);
    return root;
  }
};
