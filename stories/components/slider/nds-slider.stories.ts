import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/slider';

type SliderArgs = {
  defaultValue: number[];
  min?: number;
  max?: number;
  value?: number[];
  step?: number;
  range?: boolean;
  showPercentageLabels?: boolean;
  showValueBox?: boolean;
  showTextLabel?: boolean;
  textLabel?: string;
  disabled?: boolean;
};

const meta: Meta<SliderArgs> = {
  title: 'Components/Slider',
  component: 'nds-slider',
  args: {
    defaultValue: [50],
    min: 0,
    max: 100,
    step: 1,
    range: false,
    showPercentageLabels: false,
    showValueBox: false,
    showTextLabel: false,
    textLabel: 'Text',
    disabled: false
  },
  argTypes: {
    defaultValue: { control: 'object' },
    min: { control: 'number' },
    max: { control: 'number' },
    value: { control: 'object' },
    step: { control: 'number' },
    range: { control: 'boolean' },
    showPercentageLabels: { control: 'boolean' },
    showValueBox: { control: 'boolean' },
    showTextLabel: { control: 'boolean' },
    textLabel: { control: 'text' },
    disabled: { control: 'boolean' }
  }
};

export default meta;

type Story = StoryObj<SliderArgs>;

function createSlider(args: SliderArgs) {
  const el = document.createElement('nds-slider');
  el.setAttribute('default-value', JSON.stringify(args.defaultValue ?? [50]));
  el.setAttribute('min', String(args.min ?? 0));
  el.setAttribute('max', String(args.max ?? 100));
  el.setAttribute('step', String(args.step ?? 1));
  el.setAttribute('range', String(args.range ?? false));
  el.setAttribute('show-percentage-labels', String(args.showPercentageLabels ?? false));
  el.setAttribute('show-value-box', String(args.showValueBox ?? false));
  el.setAttribute('show-text-label', String(args.showTextLabel ?? false));
  el.setAttribute('text-label', args.textLabel ?? 'Text');
  if (args.value) {
    el.setAttribute('value', JSON.stringify(args.value));
  } else {
    el.removeAttribute('value');
  }
  if (args.disabled) {
    el.setAttribute('disabled', '');
  } else {
    el.removeAttribute('disabled');
  }
  return el;
}

function createDarkPanel() {
  const root = document.createElement('div');
  root.setAttribute('data-theme', 'dark');
  root.style.cssText = 'padding: 24px 30px; background: #0D0D0D; border-radius: 12px;';
  return root;
}

function createStackPanel() {
  const panel = createDarkPanel();
  panel.style.cssText = 'padding: 24px 30px; background: #0D0D0D; border-radius: 12px; display: grid; gap: 22px;';
  return panel;
}

function createSection(title: string) {
  const section = document.createElement('div');
  section.style.cssText = 'display: grid; gap: 14px;';
  const heading = document.createElement('div');
  heading.textContent = title;
  heading.style.cssText = 'color: #ffffff; font-size: 14px; font-weight: 700;';
  section.appendChild(heading);
  return section;
}

export const Playground: Story = {
  render: (args) => {
    const root = createDarkPanel();
    root.appendChild(createSlider(args));
    return root;
  }
};

export const Default: Story = {
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createSlider({ defaultValue: [50] }));
    return root;
  }
};

export const WithPercentageLabels: Story = {
  name: 'With Percentage Labels',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createSlider({ defaultValue: [50], showPercentageLabels: true }));
    return root;
  }
};

export const WithValueBox: Story = {
  name: 'With Value Box',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createSlider({ defaultValue: [50], showValueBox: true }));
    return root;
  }
};

export const WithTextLabel: Story = {
  name: 'With Text Label',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createSlider({ defaultValue: [50], showTextLabel: true, textLabel: 'Text' }));
    return root;
  }
};

export const Range: Story = {
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createSlider({ defaultValue: [25, 75], range: true }));
    return root;
  }
};

export const Disabled: Story = {
  render: () => {
    const root = createDarkPanel();
    root.appendChild(createSlider({ defaultValue: [50], disabled: true }));
    return root;
  }
};

export const AllVariants: Story = {
  name: 'All Variants',
  render: () => {
    const root = createStackPanel();

    const basic = createSection('Basic Sliders');
    basic.appendChild(createSlider({ defaultValue: [50] }));
    basic.appendChild(createSlider({ defaultValue: [75] }));
    basic.appendChild(createSlider({ defaultValue: [25, 75], range: true }));
    root.appendChild(basic);

    const percentages = createSection('With Percentage Labels');
    percentages.appendChild(createSlider({ defaultValue: [50], showPercentageLabels: true }));
    percentages.appendChild(createSlider({ defaultValue: [25], showPercentageLabels: true }));
    percentages.appendChild(createSlider({ defaultValue: [75], showPercentageLabels: true }));
    root.appendChild(percentages);

    const valueBoxes = createSection('With Value Boxes');
    valueBoxes.appendChild(createSlider({ defaultValue: [50], showValueBox: true }));
    valueBoxes.appendChild(createSlider({ defaultValue: [0], showValueBox: true }));
    valueBoxes.appendChild(createSlider({ defaultValue: [100], showValueBox: true }));
    root.appendChild(valueBoxes);

    const textLabels = createSection('With Text Labels');
    textLabels.appendChild(createSlider({ defaultValue: [50], showTextLabel: true, textLabel: 'Text' }));
    textLabels.appendChild(createSlider({ defaultValue: [0], showTextLabel: true, textLabel: 'Text' }));
    textLabels.appendChild(createSlider({ defaultValue: [100], showTextLabel: true, textLabel: 'Text' }));
    root.appendChild(textLabels);

    const positions = createSection('All Positions');
    positions.appendChild(createSlider({ defaultValue: [0] }));
    positions.appendChild(createSlider({ defaultValue: [25] }));
    positions.appendChild(createSlider({ defaultValue: [50] }));
    positions.appendChild(createSlider({ defaultValue: [75] }));
    positions.appendChild(createSlider({ defaultValue: [100] }));
    positions.appendChild(createSlider({ defaultValue: [0], showPercentageLabels: true }));
    positions.appendChild(createSlider({ defaultValue: [25], showPercentageLabels: true }));
    positions.appendChild(createSlider({ defaultValue: [50], showPercentageLabels: true }));
    positions.appendChild(createSlider({ defaultValue: [75], showPercentageLabels: true }));
    positions.appendChild(createSlider({ defaultValue: [100], showValueBox: true }));
    positions.appendChild(createSlider({ defaultValue: [0], showValueBox: true }));
    positions.appendChild(createSlider({ defaultValue: [25], showValueBox: true }));
    positions.appendChild(createSlider({ defaultValue: [50], showValueBox: true }));
    positions.appendChild(createSlider({ defaultValue: [75], showValueBox: true }));
    positions.appendChild(createSlider({ defaultValue: [100], showTextLabel: true, textLabel: 'Text' }));
    positions.appendChild(createSlider({ defaultValue: [0], showTextLabel: true, textLabel: 'Text' }));
    positions.appendChild(createSlider({ defaultValue: [25], showTextLabel: true, textLabel: 'Text' }));
    positions.appendChild(createSlider({ defaultValue: [50], showTextLabel: true, textLabel: 'Text' }));
    positions.appendChild(createSlider({ defaultValue: [75], showTextLabel: true, textLabel: 'Text' }));
    root.appendChild(positions);

    return root;
  }
};
