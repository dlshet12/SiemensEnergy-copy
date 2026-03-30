import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/switch';

const meta: Meta = {
  title: 'Components/Switch',
  component: 'nds-switch',
  args: {
    label: 'Enable feature',
    checked: false,
    showIcon: false,
    disabled: false,
    size: 'desktop',
    state: 'default'
  },
  argTypes: {
    label: { control: 'text' },
    checked: { control: 'boolean' },
    showIcon: { control: 'boolean' },
    disabled: { control: 'boolean' },
    size: { control: 'select', options: ['desktop', 'mobile'] },
    state: { control: 'select', options: ['default', 'hover', 'focus', 'active'] }
  }
};

export default meta;

type Story = StoryObj<{
  label: string;
  checked: boolean;
  showIcon: boolean;
  disabled: boolean;
  size: 'desktop' | 'mobile';
  state: 'default' | 'hover' | 'focus' | 'active';
}>;

function createSwitch(args: {
  label?: string;
  checked?: boolean;
  showIcon?: boolean;
  disabled?: boolean;
  size?: 'desktop' | 'mobile';
  state?: 'default' | 'hover' | 'focus' | 'active';
}) {
  const el = document.createElement('nds-switch');
  if (args.label !== undefined) el.setAttribute('label', args.label);
  if (args.checked) el.setAttribute('checked', '');
  if (args.showIcon) el.setAttribute('show-icon', '');
  if (args.disabled) el.setAttribute('disabled', '');
  if (args.size) el.setAttribute('size', args.size);
  if (args.state && args.state !== 'default') el.setAttribute('state', args.state);
  return el;
}

function createPanel(content: HTMLElement) {
  const root = document.createElement('div');
  root.setAttribute('data-theme', 'dark');
  root.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px;';
  root.appendChild(content);
  return root;
}

function createStack(...children: HTMLElement[]) {
  const stack = document.createElement('div');
  stack.style.cssText = 'display: grid; gap: 16px;';
  children.forEach((child) => stack.appendChild(child));
  return stack;
}

function createRow(label: string, args: Parameters<typeof createSwitch>[0]) {
  const row = document.createElement('div');
  row.style.cssText = 'display: flex; align-items: center; gap: 12px;';
  row.appendChild(createSwitch({ label, ...args }));
  return row;
}

function createMatrixPanel(size: 'desktop' | 'mobile') {
  const states = [
    { heading: 'Enabled', args: { size } },
    { heading: 'Hover', args: { size, state: 'hover' as const } },
    { heading: 'Focused', args: { size, state: 'focus' as const } },
    { heading: 'Disabled', args: { size, disabled: true } }
  ];

  const groups = [
    { label: 'Selected', args: { checked: true } },
    { label: 'Selected with icon', args: { checked: true, showIcon: true } },
    { label: 'Not Selected', args: {} },
    { label: 'Not Selected with icon', args: { showIcon: true } }
  ];

  const wrapper = document.createElement('div');
  wrapper.style.cssText = 'display: grid; gap: 18px;';

  const header = document.createElement('div');
  header.style.cssText = `display: grid; grid-template-columns: 180px repeat(${states.length}, max-content); gap: 20px; align-items: center;`;
  header.appendChild(document.createElement('div'));
  states.forEach((state) => {
    const label = document.createElement('div');
    label.textContent = state.heading;
    label.style.cssText = 'font-size: 14px; color: #EDEDED;';
    header.appendChild(label);
  });
  wrapper.appendChild(header);

  groups.forEach((group) => {
    const row = document.createElement('div');
    row.style.cssText = `display: grid; grid-template-columns: 180px repeat(${states.length}, max-content); gap: 20px; align-items: center;`;

    const label = document.createElement('div');
    label.textContent = group.label;
    label.style.cssText = 'font-size: 14px; color: #EDEDED;';
    row.appendChild(label);

    states.forEach((state) => {
      row.appendChild(createSwitch({ ...group.args, ...state.args }));
    });

    wrapper.appendChild(row);
  });

  return wrapper;
}

export const Playground: Story = {
  render: (args) => createPanel(createSwitch(args))
};

export const Default: Story = {
  render: () => createPanel(createStack(
    createRow('Default Off', {}),
    createRow('Default On', { checked: true })
  ))
};

export const WithIcon: Story = {
  render: () => createPanel(createStack(
    createRow('Enable notifications', { showIcon: true }),
    createRow('Enable notifications', { checked: true, showIcon: true })
  ))
};

export const Disabled: Story = {
  render: () => createPanel(createStack(
    createRow('Disabled switch', { disabled: true }),
    createRow('Disabled switch', { checked: true, disabled: true }),
    createRow('Disabled switch', { showIcon: true, disabled: true }),
    createRow('Disabled switch', { checked: true, showIcon: true, disabled: true })
  ))
};

export const WithoutLabel: Story = {
  render: () => createPanel(createStack(
    createSwitch({}),
    createSwitch({ checked: true })
  ))
};

export const WithIconNoLabel: Story = {
  render: () => createPanel(createStack(
    createSwitch({ showIcon: true }),
    createSwitch({ checked: true, showIcon: true })
  ))
};

export const Interactive: Story = {
  render: () => createPanel(createStack(
    createRow('Default variant', {}),
    createRow('With icon variant', { showIcon: true })
  ))
};

export const AllVariants: Story = {
  render: () => {
    const root = document.createElement('div');
    root.setAttribute('data-theme', 'dark');
    root.style.cssText = 'display: grid; grid-template-columns: repeat(2, minmax(320px, 1fr)); gap: 24px; padding: 24px; background: #0D0D0D; border-radius: 12px;';

    const desktopPanel = document.createElement('div');
    desktopPanel.style.cssText = 'display: grid; gap: 16px;';
    const desktopTitle = document.createElement('div');
    desktopTitle.textContent = 'Switch/Desktop & Tablet';
    desktopTitle.style.cssText = 'font-size: 16px; font-weight: 600; color: #C89FFF;';
    desktopPanel.appendChild(desktopTitle);
    desktopPanel.appendChild(createMatrixPanel('desktop'));

    const mobilePanel = document.createElement('div');
    mobilePanel.style.cssText = 'display: grid; gap: 16px;';
    const mobileTitle = document.createElement('div');
    mobileTitle.textContent = 'Switch/Mobile';
    mobileTitle.style.cssText = 'font-size: 16px; font-weight: 600; color: #C89FFF;';
    mobilePanel.appendChild(mobileTitle);
    mobilePanel.appendChild(createMatrixPanel('mobile'));

    root.appendChild(desktopPanel);
    root.appendChild(mobilePanel);
    return root;
  }
};
