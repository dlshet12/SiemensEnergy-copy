import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/rating';

type RatingArgs = {
  value: number;
  count?: number;
  showCount?: boolean;
  allowHalf?: boolean;
  readOnly?: boolean;
  max?: number;
  variant?: 'default' | 'compact';
};

const meta: Meta<RatingArgs> = {
  title: 'Components/Rating',
  component: 'nds-rating',
  args: {
    value: 4.9,
    count: 123,
    showCount: true,
    allowHalf: true,
    readOnly: true,
    max: 5,
    variant: 'default'
  },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 5, step: 0.1 } },
    count: { control: 'number' },
    showCount: { control: 'boolean' },
    allowHalf: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    max: { control: 'number' },
    variant: { control: 'select', options: ['default', 'compact'] }
  }
};

export default meta;

type Story = StoryObj<RatingArgs>;

function createRating(args: RatingArgs) {
  const el = document.createElement('nds-rating');
  el.setAttribute('value', String(args.value ?? 0));
  el.setAttribute('count', String(args.count ?? 0));
  el.setAttribute('show-count', String(args.showCount ?? true));
  el.setAttribute('allow-half', String(args.allowHalf ?? true));
  el.setAttribute('read-only', String(args.readOnly ?? true));
  el.setAttribute('max', String(args.max ?? 5));
  el.setAttribute('variant', args.variant ?? 'default');
  return el;
}

function createDarkPanel() {
  const root = document.createElement('div');
  root.setAttribute('data-theme', 'dark');
  root.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px;';
  return root;
}

function createStackPanel() {
  const panel = createDarkPanel();
  panel.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px; display: grid; gap: 24px;';
  return panel;
}

function createRow(args: RatingArgs) {
  const row = document.createElement('div');
  row.appendChild(createRating(args));
  return row;
}

export const Playground: Story = {
  render: (args) => {
    const root = createDarkPanel();
    root.appendChild(createRating(args));
    return root;
  }
};

export const Default: Story = {
  render: () => {
    const root = createDarkPanel();
    root.appendChild(
      createRating({
        value: 4.9,
        count: 123,
        showCount: true,
        allowHalf: true,
        readOnly: true,
        max: 5,
        variant: 'default'
      })
    );
    return root;
  }
};

export const WithHalfStar: Story = {
  name: 'With Half Star',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(
      createRating({
        value: 4.5,
        count: 123,
        showCount: true,
        allowHalf: true,
        readOnly: true,
        max: 5,
        variant: 'default'
      })
    );
    return root;
  }
};

export const FullStars: Story = {
  name: 'Full Stars',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(
      createRating({
        value: 5,
        count: 456,
        showCount: true,
        allowHalf: true,
        readOnly: true,
        max: 5,
        variant: 'default'
      })
    );
    return root;
  }
};

export const LowRating: Story = {
  name: 'Low Rating',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(
      createRating({
        value: 2.5,
        count: 50,
        showCount: true,
        allowHalf: true,
        readOnly: true,
        max: 5,
        variant: 'default'
      })
    );
    return root;
  }
};

export const WithoutCount: Story = {
  name: 'Without Count',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(
      createRating({
        value: 4.9,
        count: 123,
        showCount: false,
        allowHalf: true,
        readOnly: true,
        max: 5,
        variant: 'default'
      })
    );
    return root;
  }
};

export const Interactive: Story = {
  render: () => {
    const root = createDarkPanel();
    root.appendChild(
      createRating({
        value: 0,
        count: 0,
        showCount: true,
        allowHalf: false,
        readOnly: false,
        max: 5,
        variant: 'default'
      })
    );
    return root;
  }
};

export const VariousRatings: Story = {
  name: 'Various Ratings',
  render: () => {
    const root = createStackPanel();
    [
      { value: 5, count: 100 },
      { value: 4.5, count: 250 },
      { value: 4, count: 75 },
      { value: 3.5, count: 30 },
      { value: 2.5, count: 10 },
      { value: 1, count: 5 }
    ].forEach(({ value, count }) => {
      root.appendChild(
        createRow({
          value,
          count,
          showCount: true,
          allowHalf: true,
          readOnly: true,
          max: 5,
          variant: 'default'
        })
      );
    });
    return root;
  }
};

export const Compact: Story = {
  render: () => {
    const root = createDarkPanel();
    root.appendChild(
      createRating({
        value: 4.9,
        count: 123,
        showCount: true,
        allowHalf: true,
        readOnly: true,
        max: 5,
        variant: 'compact'
      })
    );
    return root;
  }
};

export const CompactWithoutCount: Story = {
  name: 'Compact Without Count',
  render: () => {
    const root = createDarkPanel();
    root.appendChild(
      createRating({
        value: 4.9,
        count: 123,
        showCount: false,
        allowHalf: true,
        readOnly: true,
        max: 5,
        variant: 'compact'
      })
    );
    return root;
  }
};
