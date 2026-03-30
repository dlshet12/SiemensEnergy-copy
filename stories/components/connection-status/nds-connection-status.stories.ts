import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/connection-status';

const meta: Meta = {
  title: 'Components/ConnectionStatus',
  component: 'nds-connection-status',
  args: {
    status: 'connected',
    variant: 'icon-only',
    detailText: '2 Sources Delayed',
    timestamp: 'Since 12:12',
    clickable: false
  },
  argTypes: {
    status: { control: 'select', options: ['connected', 'partial', 'down'] },
    variant: { control: 'select', options: ['icon-only', 'detail', 'detail-timestamp'] },
    detailText: { control: 'text' },
    timestamp: { control: 'text' },
    clickable: { control: 'boolean' }
  }
};

export default meta;

type Story = StoryObj<{
  status: 'connected' | 'partial' | 'down';
  variant: 'icon-only' | 'detail' | 'detail-timestamp';
  detailText: string;
  timestamp: string;
  clickable: boolean;
}>;

function createConnectionStatus(args?: {
  status?: 'connected' | 'partial' | 'down';
  variant?: 'icon-only' | 'detail' | 'detail-timestamp';
  detailText?: string;
  timestamp?: string;
  clickable?: boolean;
}) {
  const el = document.createElement('nds-connection-status');
  if (args?.status) el.setAttribute('status', args.status);
  if (args?.variant) el.setAttribute('variant', args.variant);
  if (args?.detailText) el.setAttribute('detail-text', args.detailText);
  if (args?.timestamp) el.setAttribute('timestamp', args.timestamp);
  if (args?.clickable) el.setAttribute('clickable', '');
  return el;
}

function createPanel(content: HTMLElement) {
  const root = document.createElement('div');
  root.setAttribute('data-theme', 'dark');
  root.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px; display: flex; justify-content: flex-start;';
  root.appendChild(content);
  return root;
}

export const Docs: Story = {
  render: (args) => createPanel(createConnectionStatus(args))
};

export const Default: Story = {
  render: () => createPanel(createConnectionStatus({ status: 'connected', variant: 'icon-only' }))
};

export const IconOnly: Story = {
  render: () => createPanel(createConnectionStatus({ status: 'connected', variant: 'icon-only' }))
};

export const Detail: Story = {
  render: () => createPanel(createConnectionStatus({ status: 'connected', variant: 'detail', detailText: '2 Sources Delayed' }))
};

export const DetailTimestamp: Story = {
  render: () =>
    createPanel(
      createConnectionStatus({
        status: 'connected',
        variant: 'detail-timestamp',
        detailText: '2 Sources Delayed',
        timestamp: 'Since 12:12'
      })
    )
};

export const AllStatuses: Story = {
  render: () => {
    const root = document.createElement('div');
    root.setAttribute('data-theme', 'dark');
    root.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px;';

    const stack = document.createElement('div');
    stack.style.cssText = 'display: grid; gap: 24px;';

    const sections = [
      {
        heading: 'Icon Only',
        items: [
          createConnectionStatus({ status: 'connected', variant: 'icon-only' }),
          createConnectionStatus({ status: 'partial', variant: 'icon-only' }),
          createConnectionStatus({ status: 'down', variant: 'icon-only' })
        ]
      },
      {
        heading: 'Detail',
        items: [
          createConnectionStatus({ status: 'connected', variant: 'detail', detailText: '2 Sources Delayed' }),
          createConnectionStatus({ status: 'partial', variant: 'detail', detailText: '2 Sources Delayed' }),
          createConnectionStatus({ status: 'down', variant: 'detail', detailText: '2 Sources Delayed' })
        ]
      },
      {
        heading: 'Detail + Timestamp',
        items: [
          createConnectionStatus({ status: 'connected', variant: 'detail-timestamp', detailText: '2 Sources Delayed', timestamp: 'Since 12:12' }),
          createConnectionStatus({ status: 'partial', variant: 'detail-timestamp', detailText: '2 Sources Delayed', timestamp: 'Since 12:12' }),
          createConnectionStatus({ status: 'down', variant: 'detail-timestamp', detailText: '2 Sources Delayed', timestamp: 'Since 12:12' })
        ]
      }
    ];

    sections.forEach((section) => {
      const wrapper = document.createElement('div');
      wrapper.style.cssText = 'display: grid; gap: 12px;';

      const heading = document.createElement('div');
      heading.textContent = section.heading;
      heading.style.cssText = 'font-size: 16px; color: #ffffff; font-weight: 600;';

      const row = document.createElement('div');
      row.style.cssText = 'display: flex; flex-wrap: wrap; gap: 12px;';
      section.items.forEach((item) => row.appendChild(item));

      wrapper.appendChild(heading);
      wrapper.appendChild(row);
      stack.appendChild(wrapper);
    });

    root.appendChild(stack);
    return root;
  }
};

export const Connected: Story = {
  render: () =>
    createPanel(
      createConnectionStatus({
        status: 'connected',
        variant: 'detail-timestamp',
        detailText: '2 Sources Delayed',
        timestamp: 'Since 12:12'
      })
    )
};

export const Partial: Story = {
  render: () =>
    createPanel(
      createConnectionStatus({
        status: 'partial',
        variant: 'detail-timestamp',
        detailText: '2 Sources Delayed',
        timestamp: 'Since 12:12'
      })
    )
};

export const Down: Story = {
  render: () =>
    createPanel(
      createConnectionStatus({
        status: 'down',
        variant: 'detail-timestamp',
        detailText: '2 Sources Delayed',
        timestamp: 'Since 12:12'
      })
    )
};

export const Clickable: Story = {
  render: () =>
    createPanel(
      createConnectionStatus({
        status: 'connected',
        variant: 'detail-timestamp',
        detailText: '2 Sources Delayed',
        timestamp: 'Since 12:12',
        clickable: true
      })
    )
};
