import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/asset-health';

type AssetData = {
  name: string;
  date: string;
  time: string;
  health: number;
  efficiency: number;
  lifespan: string;
  critical?: boolean;
};

const DEFAULT_ASSETS: AssetData[] = [
  { name: 'Transformer - 07', date: '12/01/2025', time: '10:30 AM', health: 72, efficiency: 92, lifespan: '5y', critical: true },
  { name: 'Substation-21', date: '12/01/2025', time: '09:45 AM', health: 85, efficiency: 88, lifespan: '3y' }
];

const meta: Meta = {
  title: 'Components/AssetHealth',
  component: 'nds-asset-health',
  args: {
    assets: DEFAULT_ASSETS
  },
  argTypes: {
    assets: { control: 'object' }
  }
};

export default meta;

type Story = StoryObj<{
  assets: AssetData[];
}>;

function createAssetHealth(args?: { assets?: AssetData[] }) {
  const el = document.createElement('nds-asset-health');
  el.setAttribute('assets', JSON.stringify(args?.assets ?? DEFAULT_ASSETS));
  return el;
}

function createPanel(content: HTMLElement) {
  const root = document.createElement('div');
  root.setAttribute('data-theme', 'dark');
  root.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px; display: flex; justify-content: center;';
  root.appendChild(content);
  return root;
}

export const Docs: Story = {
  render: (args) => createPanel(createAssetHealth(args))
};

export const Default: Story = {
  render: () => createPanel(createAssetHealth({ assets: DEFAULT_ASSETS }))
};

export const MultipleAssets: Story = {
  render: () =>
    createPanel(
      createAssetHealth({
        assets: [
          { name: 'Generator - 12', date: '12/01/2025', time: '11:15 AM', health: 95, efficiency: 96, lifespan: '8y' },
          { name: 'Circuit Breaker - 04', date: '11/30/2025', time: '02:20 PM', health: 68, efficiency: 75, lifespan: '2y', critical: true },
          { name: 'Substation-21', date: '12/01/2025', time: '09:45 AM', health: 85, efficiency: 88, lifespan: '3y' },
          { name: 'Transformer - 09', date: '11/29/2025', time: '04:10 PM', health: 91, efficiency: 93, lifespan: '6y' }
        ]
      })
    )
};

export const CriticalHealth: Story = {
  render: () =>
    createPanel(
      createAssetHealth({
        assets: [
          { name: 'Transformer - 07', date: '12/01/2025', time: '10:30 AM', health: 72, efficiency: 92, lifespan: '5y', critical: true },
          { name: 'Generator - 03', date: '12/01/2025', time: '08:20 AM', health: 65, efficiency: 70, lifespan: '2y', critical: true }
        ]
      })
    )
};

export const GoodHealth: Story = {
  render: () =>
    createPanel(
      createAssetHealth({
        assets: [
          { name: 'Substation-21', date: '12/01/2025', time: '09:45 AM', health: 95, efficiency: 92, lifespan: '7y' },
          { name: 'Generator - 12', date: '12/01/2025', time: '11:15 AM', health: 98, efficiency: 96, lifespan: '8y' }
        ]
      })
    )
};

export const SingleAsset: Story = {
  render: () =>
    createPanel(
      createAssetHealth({
        assets: [{ name: 'Transformer - 07', date: '12/01/2025', time: '10:30 AM', health: 72, efficiency: 92, lifespan: '5y', critical: true }]
      })
    )
};

export const Empty: Story = {
  render: () => createPanel(createAssetHealth({ assets: [] }))
};
