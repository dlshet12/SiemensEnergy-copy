import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/checkbox';

const meta: Meta = {
  title: 'Components/Checkbox',
  component: 'nds-checkbox',
  args: {
    label: 'Checkbox Text',
    checked: false,
    indeterminate: false,
    disabled: false,
    readonly: false,
    state: 'default'
  },
  argTypes: {
    label: { control: 'text' },
    checked: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    state: { control: 'select', options: ['default', 'hover', 'focus', 'error'] }
  }
};

export default meta;

type Story = StoryObj<{
  label: string;
  checked: boolean;
  indeterminate: boolean;
  disabled: boolean;
  readonly: boolean;
  state: 'default' | 'hover' | 'focus' | 'error';
}>;

function createCheckbox(args: {
  label: string;
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  state?: 'default' | 'hover' | 'focus' | 'error';
}) {
  const el = document.createElement('nds-checkbox');
  if (args.checked) el.setAttribute('checked', '');
  if (args.indeterminate) el.setAttribute('indeterminate', '');
  if (args.disabled) el.setAttribute('disabled', '');
  if (args.readonly) el.setAttribute('readonly', '');
  if (args.state && args.state !== 'default') el.setAttribute('state', args.state);
  el.setAttribute('label', args.label);
  return el;
}

export const Playground: Story = {
  render: (args) => createCheckbox(args)
};

export const Default: Story = {
  args: {
    label: 'Checkbox Text',
    checked: false,
    indeterminate: false,
    disabled: false,
    readonly: false,
    state: 'default'
  },
  render: (args) => createCheckbox(args)
};

export const Checked: Story = {
  args: {
    label: 'Checkbox Text',
    checked: true,
    indeterminate: false,
    disabled: false,
    readonly: false,
    state: 'default'
  },
  render: (args) => createCheckbox(args)
};

export const Indeterminate: Story = {
  args: {
    label: 'Checkbox Text',
    checked: false,
    indeterminate: true,
    disabled: false,
    readonly: false,
    state: 'default'
  },
  render: (args) => createCheckbox(args)
};

export const Disabled: Story = {
  args: {
    label: 'Checkbox Text',
    checked: false,
    indeterminate: false,
    disabled: true,
    readonly: false,
    state: 'default'
  },
  render: (args) => createCheckbox(args)
};

export const Error: Story = {
  args: {
    label: 'Checkbox Text',
    checked: false,
    indeterminate: false,
    disabled: false,
    readonly: false,
    state: 'error'
  },
  render: (args) => createCheckbox(args)
};
