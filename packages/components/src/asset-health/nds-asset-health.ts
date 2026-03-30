type AssetData = {
  name: string;
  date: string;
  time: string;
  health: number;
  efficiency: number;
  lifespan: string;
  critical?: boolean;
};

const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-asset-card-bg: #1a1a1a;
      --nds-asset-row-bg: linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.035));
      --nds-asset-border: rgba(255, 255, 255, 0.1);
      --nds-asset-title: #ffffff;
      --nds-asset-muted: #a9a9a9;
      --nds-asset-header: #8c8c8c;
      --nds-asset-danger: #ff5d4d;
      --nds-asset-good: #00c853;
      --nds-asset-neutral: #ffffff;

      display: inline-flex;
      width: min(640px, 100%);
      color: var(--nds-asset-title);
      font-family: var(--font-family-base, system-ui, sans-serif);
    }

    .card {
      width: 100%;
      box-sizing: border-box;
      padding: 18px;
      border-radius: 10px;
      background: var(--nds-asset-card-bg);
      border: 1px solid var(--nds-asset-border);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
    }

    .header {
      display: grid;
      grid-template-columns: minmax(220px, 1.8fr) 1fr 1fr 0.8fr;
      gap: 12px;
      align-items: center;
      color: var(--nds-asset-header);
      font-size: 12px;
      line-height: 1.3;
      margin-bottom: 14px;
    }

    .header-title {
      font-size: 18px;
      color: var(--nds-asset-header);
    }

    .metric-label {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .metric-icon {
      color: var(--nds-asset-header);
      font-size: 13px;
      line-height: 1;
    }

    .rows {
      display: grid;
      gap: 12px;
    }

    .rows.scrollable {
      max-height: 290px;
      overflow-y: auto;
      padding-right: 6px;
    }

    .rows.scrollable::-webkit-scrollbar {
      width: 8px;
    }

    .rows.scrollable::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.28);
      border-radius: 999px;
    }

    .rows.scrollable::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.08);
      border-radius: 999px;
    }

    .asset {
      display: grid;
      grid-template-columns: minmax(220px, 1.8fr) 1fr 1fr 0.8fr;
      gap: 12px;
      align-items: center;
      padding: 20px 18px;
      border-radius: 10px;
      background: var(--nds-asset-row-bg);
      border: 1px solid var(--nds-asset-border);
    }

    .asset-main {
      min-width: 0;
      display: grid;
      gap: 10px;
    }

    .asset-name-row {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .asset-name {
      font-size: 16px;
      font-weight: 700;
      color: var(--nds-asset-title);
      min-width: 0;
    }

    .alert {
      width: 22px;
      height: 22px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: #ff3327;
      color: #ffffff;
      font-size: 12px;
      font-weight: 700;
      flex: 0 0 auto;
    }

    .asset-meta {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      color: var(--nds-asset-muted);
      font-size: 12px;
      line-height: 1.3;
    }

    .divider {
      width: 1px;
      height: 14px;
      background: rgba(255, 255, 255, 0.18);
      flex: 0 0 auto;
    }

    .metric-value {
      font-size: 14px;
      font-weight: 700;
      color: var(--nds-asset-neutral);
      text-align: center;
    }

    .metric-value.good {
      color: var(--nds-asset-good);
    }

    .metric-value.bad {
      color: var(--nds-asset-danger);
    }

    .empty {
      min-height: 150px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--nds-asset-muted);
      font-size: 14px;
      border-radius: 10px;
      border: 1px dashed rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.015);
    }
  </style>
  <div class="card" part="card">
    <div class="header" part="header">
      <div class="header-title">Asset Health Card</div>
      <div class="metric-label"><span class="metric-icon">♡</span><span>Health</span></div>
      <div class="metric-label"><span class="metric-icon">♡</span><span>Efficiency</span></div>
      <div class="metric-label"><span class="metric-icon">♡</span><span>Lifespan</span></div>
    </div>
    <div class="rows" part="rows"></div>
  </div>
`;

export class NdsAssetHealth extends HTMLElement {
  static get observedAttributes() {
    return ['assets'];
  }

  private _rows: HTMLDivElement | null = null;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._rows = root.querySelector('.rows');
  }

  connectedCallback() {
    ['assets'].forEach((prop) => this._upgradeProperty(prop));
    this._render();
  }

  attributeChangedCallback() {
    this._render();
  }

  private _getAssets(): AssetData[] {
    const raw = this.getAttribute('assets');
    if (!raw) return [];

    try {
      const parsed = JSON.parse(raw) as AssetData[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private _metricClass(value: number) {
    if (value >= 90) return 'metric-value good';
    if (value < 80) return 'metric-value bad';
    return 'metric-value';
  }

  private _render() {
    if (!this._rows) return;

    const assets = this._getAssets();
    this._rows.innerHTML = '';
    this._rows.classList.toggle('scrollable', assets.length > 2);

    if (assets.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty';
      empty.textContent = 'No assets available.';
      this._rows.appendChild(empty);
      return;
    }

    assets.forEach((asset) => {
      const row = document.createElement('div');
      row.className = 'asset';

      const main = document.createElement('div');
      main.className = 'asset-main';

      const nameRow = document.createElement('div');
      nameRow.className = 'asset-name-row';

      const name = document.createElement('div');
      name.className = 'asset-name';
      name.textContent = asset.name;
      nameRow.appendChild(name);

      if (asset.critical || asset.health < 80) {
        const alert = document.createElement('span');
        alert.className = 'alert';
        alert.textContent = '!';
        nameRow.appendChild(alert);
      }

      const meta = document.createElement('div');
      meta.className = 'asset-meta';

      const date = document.createElement('span');
      date.textContent = asset.date;
      const divider = document.createElement('span');
      divider.className = 'divider';
      const time = document.createElement('span');
      time.textContent = asset.time;

      meta.appendChild(date);
      meta.appendChild(divider);
      meta.appendChild(time);

      main.appendChild(nameRow);
      main.appendChild(meta);

      const health = document.createElement('div');
      health.className = this._metricClass(asset.health);
      health.textContent = `${asset.health}%`;

      const efficiency = document.createElement('div');
      efficiency.className = this._metricClass(asset.efficiency);
      efficiency.textContent = `${asset.efficiency}%`;

      const lifespan = document.createElement('div');
      lifespan.className = 'metric-value';
      lifespan.textContent = asset.lifespan;

      row.appendChild(main);
      row.appendChild(health);
      row.appendChild(efficiency);
      row.appendChild(lifespan);

      this._rows?.appendChild(row);
    });
  }

  private _upgradeProperty(prop: string) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = (this as any)[prop];
      delete (this as any)[prop];
      (this as any)[prop] = value;
    }
  }
}

if (!customElements.get('nds-asset-health')) {
  customElements.define('nds-asset-health', NdsAssetHealth);
}
