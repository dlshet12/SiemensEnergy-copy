import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/tooltip';
import '../../../packages/components/src/button';

type TooltipArgs = {
  label: string;
  position?: 'top' | 'right' | 'bottom' | 'left';
  openDelay?: number;
  closeDelay?: number;
  triggerText?: string;
};

const meta: Meta<TooltipArgs> = {
  title: 'Components/Tooltip',
  component: 'nds-tooltip',
  args: {
    label: 'This is a tooltip',
    position: 'right',
    openDelay: 0,
    closeDelay: 0,
    triggerText: 'Hover me'
  },
  argTypes: {
    label: { control: 'text' },
    position: { control: 'select', options: ['top', 'right', 'bottom', 'left'] },
    openDelay: { control: 'number' },
    closeDelay: { control: 'number' },
    triggerText: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<TooltipArgs>;

function makeTooltip(args: TooltipArgs, trigger: HTMLElement) {
  const el = document.createElement('nds-tooltip');
  el.setAttribute('label', args.label);
  el.setAttribute('position', args.position ?? 'right');
  el.setAttribute('open-delay', String(args.openDelay ?? 0));
  el.setAttribute('close-delay', String(args.closeDelay ?? 0));
  el.appendChild(trigger);
  return el;
}

function makeTriggerButton(text: string) {
  const button = document.createElement('nds-button');
  button.setAttribute('variant', 'primary');
  button.setAttribute('size', 'medium');
  button.textContent = text;
  return button;
}

function makeIconButton() {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'v';
  button.style.cssText =
    'width: 56px; height: 40px; border: 0; border-radius: 6px; background: #6F1D9B; color: white; font-size: 18px; font-weight: 700; cursor: pointer;';
  return button;
}

function createDarkPanel() {
  const root = document.createElement('div');
  root.setAttribute('data-theme', 'dark');
    root.style.cssText =
    'display: grid; place-items: center;';
  // root.style.cssText =
  //   'padding: 40px 30px; background: #0D0D0D; border-radius: 12px; min-height: 160px; display: grid; place-items: center;';
  return root;
}

export const Playground: Story = {
  render: (args) => {
    const root = createDarkPanel();
    root.appendChild(makeTooltip(args, makeTriggerButton(args.triggerText ?? 'Hover me')));
    return root;
  }
};

export const Default: Story = {
  render: () => {
    const root = createDarkPanel();
    root.appendChild(
      makeTooltip(
        {
          label: 'This is a tooltip',
          position: 'right',
          openDelay: 0,
          closeDelay: 0
        },
        makeTriggerButton('Hover me')
      )
    );
    return root;
  }
};

export const OnIconButton: Story = {
  name: 'On Icon Button',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(
      makeTooltip(
        {
          label: 'Download',
          position: 'top',
          openDelay: 0,
          closeDelay: 0
        },
        makeIconButton()
      )
    );
    return root;
  }
};
