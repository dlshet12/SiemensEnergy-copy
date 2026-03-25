import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/radio';

const meta: Meta = {
  title: 'Components/Radio',
  component: 'nds-radio',
  args: {
    label: 'Label',
    name: 'storybook-radio',
    value: 'option-1',
    checked: false,
    disabled: false,
    state: 'default'
  },
  argTypes: {
    label: { control: 'text' },
    name: { control: 'text' },
    value: { control: 'text' },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    state: { control: 'select', options: ['default', 'hover', 'active', 'focus', 'error'] }
  }
};

export default meta;

type Story = StoryObj<{
  label: string;
  name: string;
  value: string;
  checked: boolean;
  disabled: boolean;
  state: 'default' | 'hover' | 'active' | 'focus' | 'error';
}>;

function createRadio(args: {
  label: string;
  name?: string;
  value?: string;
  checked?: boolean;
  disabled?: boolean;
  state?: 'default' | 'hover' | 'active' | 'focus' | 'error';
}) {
  const el = document.createElement('nds-radio');
  if (args.checked) el.setAttribute('checked', '');
  if (args.disabled) el.setAttribute('disabled', '');
  if (args.name) el.setAttribute('name', args.name);
  if (args.value) el.setAttribute('value', args.value);
  if (args.state && args.state !== 'default') el.setAttribute('state', args.state);
  el.setAttribute('label', args.label);
  return el;
}

export const Playground: Story = {
  render: (args) => createRadio(args)
};

export const Default: Story = {
  render: () => {
    const root = document.createElement('div');
    root.setAttribute('data-theme', 'dark');
    root.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px;';

    const group = document.createElement('div');
    group.style.cssText = 'display: flex; gap: 16px; align-items: center;';
    group.appendChild(createRadio({ label: 'Small', name: 'default-radio', value: 'small' }));
    group.appendChild(createRadio({ label: 'Medium', name: 'default-radio', value: 'medium' }));
    group.appendChild(createRadio({ label: 'Large', name: 'default-radio', value: 'large' }));

    root.appendChild(group);
    return root;
  }
};

export const RadioGroup: Story = {
  render: () => {
    const root = document.createElement('div');
    root.setAttribute('data-theme', 'dark');
    root.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px;';

    const group = document.createElement('div');
    group.style.cssText = 'display: flex; gap: 16px; align-items: center;';
    group.appendChild(createRadio({ label: 'Option 1', name: 'radio-group', value: 'option-1' }));
    group.appendChild(createRadio({ label: 'Option 2', name: 'radio-group', value: 'option-2', checked: true }));
    group.appendChild(createRadio({ label: 'Option 3', name: 'radio-group', value: 'option-3' }));

    root.appendChild(group);
    return root;
  }
};

export const RadioDisabled: Story = {
  render: () => {
    const root = document.createElement('div');
    root.setAttribute('data-theme', 'dark');
    root.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px;';

    const group = document.createElement('div');
    group.style.cssText = 'display: flex; gap: 16px; align-items: center;';
    group.appendChild(createRadio({ label: 'Disabled Option', name: 'radio-disabled', value: 'disabled-option', disabled: true }));
    group.appendChild(createRadio({ label: 'Disabled Checked', name: 'radio-disabled', value: 'disabled-checked', checked: true, disabled: true }));

    root.appendChild(group);
    return root;
  }
};

export const RadioError: Story = {
  render: () => {
    const root = document.createElement('div');
    root.setAttribute('data-theme', 'dark');
    root.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px;';

    root.appendChild(createRadio({ label: 'Option with Error', name: 'radio-error', value: 'error-option', state: 'error' }));
    return root;
  }
};
