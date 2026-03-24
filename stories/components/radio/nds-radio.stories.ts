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
    state: 'default',
    theme: 'light'
  },
  argTypes: {
    label: { control: 'text' },
    name: { control: 'text' },
    value: { control: 'text' },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    state: { control: 'select', options: ['default', 'hover', 'active', 'focus', 'error'] },
    theme: { control: 'select', options: ['light', 'dark'] }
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
  theme: 'light' | 'dark';
}>;

function createRadio(args: {
  label: string;
  name?: string;
  value?: string;
  checked?: boolean;
  disabled?: boolean;
  state?: 'default' | 'hover' | 'active' | 'focus' | 'error';
  theme?: 'light' | 'dark';
}) {
  const el = document.createElement('nds-radio');
  if (args.checked) el.setAttribute('checked', '');
  if (args.disabled) el.setAttribute('disabled', '');
  if (args.name) el.setAttribute('name', args.name);
  if (args.value) el.setAttribute('value', args.value);
  if (args.state && args.state !== 'default') el.setAttribute('state', args.state);
  if (args.theme) el.setAttribute('theme', args.theme);
  el.setAttribute('label', args.label);
  return el;
}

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
  list.appendChild(createRadio({ label: 'Label', name: `theme-${theme}`, value: 'one', theme }));
  list.appendChild(createRadio({ label: 'Label', name: `theme-${theme}`, value: 'two', checked: true, theme }));

  panel.appendChild(list);
  return panel;
}

export const Playground: Story = {
  render: (args) => createRadio(args)
};

export const StatesMatrix: Story = {
  render: () => {
    const root = document.createElement('div');
    root.style.cssText =
      'font-family: var(--font-family-base, \'DM Sans\'), system-ui, sans-serif; color: #f5f5f5; padding: 24px; background: #0D0D0D; border-radius: 12px; border: 2px dashed rgba(145, 120, 255, 0.55);';

    const heading = document.createElement('div');
    heading.textContent = 'Radio states';
    heading.style.cssText = 'font-size: 14px; font-weight: 600; margin-bottom: 18px;';
    root.appendChild(heading);

    const grid = document.createElement('div');
    grid.style.cssText =
      'display: grid; grid-template-columns: 120px repeat(5, max-content); gap: 12px 18px; align-items: center;';

    const headers = ['Default', 'Hover', 'Mouse Down', 'Mouse Up', 'Selected'];
    const topLeft = document.createElement('div');
    topLeft.textContent = '';
    grid.appendChild(topLeft);

    headers.forEach((header) => {
      const cell = document.createElement('div');
      cell.textContent = header;
      cell.style.cssText = 'font-size: 11px; color: #d9d9d9; font-weight: 600;';
      grid.appendChild(cell);
    });

    const enabledLabel = document.createElement('div');
    enabledLabel.textContent = 'Enabled';
    enabledLabel.style.cssText = 'font-size: 12px; color: #E6E6E6;';
    grid.appendChild(enabledLabel);
    grid.appendChild(createRadio({ label: 'Label', name: 'matrix-enabled', value: 'default', theme: 'dark' }));
    grid.appendChild(createRadio({ label: 'Label', name: 'matrix-enabled', value: 'hover', state: 'hover', theme: 'dark' }));
    grid.appendChild(createRadio({ label: 'Label', name: 'matrix-enabled', value: 'active', state: 'active', theme: 'dark' }));
    grid.appendChild(createRadio({ label: 'Label', name: 'matrix-enabled', value: 'mouse-up', state: 'focus', theme: 'dark' }));
    grid.appendChild(createRadio({ label: 'Label', name: 'matrix-enabled', value: 'selected', checked: true, theme: 'dark' }));

    const disabledLabel = document.createElement('div');
    disabledLabel.textContent = 'Default - Disabled';
    disabledLabel.style.cssText = 'font-size: 12px; color: #E6E6E6;';
    grid.appendChild(disabledLabel);
    grid.appendChild(createRadio({ label: 'Label', name: 'matrix-disabled', value: 'default-disabled', disabled: true, theme: 'dark' }));
    grid.appendChild(createRadio({ label: 'Label', name: 'matrix-disabled', value: 'hover-disabled', disabled: true, state: 'hover', theme: 'dark' }));
    grid.appendChild(createRadio({ label: 'Label', name: 'matrix-disabled', value: 'active-disabled', disabled: true, state: 'active', theme: 'dark' }));
    grid.appendChild(createRadio({ label: 'Label', name: 'matrix-disabled', value: 'mouse-up-disabled', disabled: true, state: 'focus', theme: 'dark' }));
    grid.appendChild(createRadio({ label: 'Label', name: 'matrix-disabled', value: 'selected-disabled', checked: true, disabled: true, theme: 'dark' }));

    const selectedDisabledLabel = document.createElement('div');
    selectedDisabledLabel.textContent = 'Selected - Disabled';
    selectedDisabledLabel.style.cssText = 'font-size: 12px; color: #E6E6E6;';
    grid.appendChild(selectedDisabledLabel);
    grid.appendChild(createRadio({ label: 'Label', name: 'matrix-selected-disabled', value: 'default-selected-disabled', checked: true, disabled: true, theme: 'dark' }));
    grid.appendChild(createRadio({ label: 'Label', name: 'matrix-selected-disabled', value: 'hover-selected-disabled', checked: true, disabled: true, state: 'hover', theme: 'dark' }));
    grid.appendChild(createRadio({ label: 'Label', name: 'matrix-selected-disabled', value: 'active-selected-disabled', checked: true, disabled: true, state: 'active', theme: 'dark' }));
    grid.appendChild(createRadio({ label: 'Label', name: 'matrix-selected-disabled', value: 'mouse-up-selected-disabled', checked: true, disabled: true, state: 'focus', theme: 'dark' }));
    grid.appendChild(createRadio({ label: 'Label', name: 'matrix-selected-disabled', value: 'selected-selected-disabled', checked: true, disabled: true, theme: 'dark' }));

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
