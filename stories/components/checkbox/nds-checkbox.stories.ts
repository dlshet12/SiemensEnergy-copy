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
    state: 'default',
    theme: 'light'
  },
  argTypes: {
    label: { control: 'text' },
    checked: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    state: { control: 'select', options: ['default', 'hover', 'focus', 'error'] },
    theme: { control: 'select', options: ['light', 'dark'] }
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
  theme: 'light' | 'dark';
}>;

function createCheckbox(args: {
  label: string;
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  state?: 'default' | 'hover' | 'focus' | 'error';
  theme?: 'light' | 'dark';
}) {
  const el = document.createElement('nds-checkbox');
  if (args.checked) el.setAttribute('checked', '');
  if (args.indeterminate) el.setAttribute('indeterminate', '');
  if (args.disabled) el.setAttribute('disabled', '');
  if (args.readonly) el.setAttribute('readonly', '');
  if (args.state && args.state !== 'default') el.setAttribute('state', args.state);
  if (args.theme) el.setAttribute('theme', args.theme);
  el.setAttribute('label', args.label);
  return el;
}

const CHECKBOX_ROWS = [
  { label: 'Default Checkbox', args: { checked: false } },
  { label: 'Selected Checkbox', args: { checked: true } },
  { label: 'Intermediate Checkbox', args: { indeterminate: true } },
  { label: 'Error Checkbox', args: { state: 'error' as const } },
  { label: 'Read-Only Checkbox', args: { checked: true, readonly: true } },
  { label: 'Disabled Checkbox', args: { checked: false, disabled: true } },
  { label: 'Focus Checkbox', args: { checked: true, state: 'focus' as const } }
];

function createThemePanel(theme: 'dark' | 'light') {
  const panel = document.createElement('div');
  panel.style.cssText = [
    'flex: 1 1 320px',
    'min-width: 280px',
    'padding: 32px',
    'border-radius: 16px',
    theme === 'dark' ? 'background: #101010' : 'background: #FFFFFF',
    theme === 'dark' ? 'color: #F5F5F5' : 'color: #050505',
    'display: flex',
    'justify-content: center'
  ].join('; ');

  const list = document.createElement('div');
  list.style.cssText = 'display: grid; gap: 18px;';

  CHECKBOX_ROWS.forEach((row) => {
    list.appendChild(createCheckbox({ label: 'Checkbox Text', theme, ...row.args }));
  });

  panel.appendChild(list);
  return panel;
}

export const Playground: Story = {
  render: (args) => createCheckbox(args)
};

export const StatesMatrix: Story = {
  render: () => {
    const root = document.createElement('div');
    root.style.cssText =
      'font-family: var(--font-family-base, \'DM Sans\'), system-ui, sans-serif; color: #f5f5f5; padding: 24px; background: #0D0D0D; border-radius: 12px; border: 2px dashed rgba(145, 120, 255, 0.55);';

    const heading = document.createElement('div');
    heading.textContent = 'Checkbox states';
    heading.style.cssText = 'font-size: 14px; font-weight: 600; margin-bottom: 18px;';
    root.appendChild(heading);

    const grid = document.createElement('div');
    grid.style.cssText =
      'display: grid; grid-template-columns: minmax(220px, 280px) minmax(160px, 220px); gap: 12px 24px; align-items: center;';

    CHECKBOX_ROWS.forEach((row) => {
      const componentCell = document.createElement('div');
      componentCell.appendChild(createCheckbox({ label: 'Checkbox Text', theme: 'dark', ...row.args }));

      const labelCell = document.createElement('div');
      labelCell.textContent = row.label;
      labelCell.style.cssText = 'font-size: 12px; color: #E6E6E6;';

      grid.appendChild(componentCell);
      grid.appendChild(labelCell);
    });

    root.appendChild(grid);
    return root;
  }
};

export const ThemePreview: Story = {
  render: () => {
    const root = document.createElement('div');
    root.style.cssText =
      'display: flex; flex-wrap: wrap; gap: 24px; padding: 12px; font-family: var(--font-family-base, \'DM Sans\'), system-ui, sans-serif;';

    root.appendChild(createThemePanel('dark'));
    root.appendChild(createThemePanel('light'));

    return root;
  }
};
