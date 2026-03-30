const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-progress-track: rgba(255, 255, 255, 0.18);
      --nds-progress-fill: #a855f7;
      --nds-progress-label: #ffffff;
      --nds-progress-value: #a855f7;
      --nds-progress-width: 420px;
      --nds-progress-height: 4px;

      display: inline-flex;
      width: min(100%, var(--nds-progress-width));
      font-family: var(--font-family-base, system-ui, sans-serif);
    }

    :host-context([data-theme='light']) {
      --nds-progress-track: rgba(17, 24, 39, 0.16);
      --nds-progress-fill: #824ace;
      --nds-progress-label: #111827;
      --nds-progress-value: #824ace;
    }

    .root {
      display: grid;
      gap: 10px;
      width: 100%;
    }

    .top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      width: 100%;
    }

    .label,
    .value {
      font-size: 0.8125rem;
      line-height: 1.35;
    }

    .label {
      color: var(--nds-progress-label);
      font-weight: 600;
    }

    .value {
      color: var(--nds-progress-value);
      white-space: nowrap;
    }

    .track {
      position: relative;
      width: 100%;
      height: var(--nds-progress-height);
      border-radius: 999px;
      background: var(--nds-progress-track);
      overflow: hidden;
    }

    .fill {
      position: absolute;
      inset: 0 auto 0 0;
      width: 0%;
      border-radius: inherit;
      background: var(--nds-progress-fill);
      transition: width 180ms ease-out;
    }

    :host([show-percentage='false']) .value {
      display: none;
    }
  </style>
  <div class="root" part="root">
    <div class="top" part="top">
      <div class="label" part="label">Loading, please wait...</div>
      <div class="value" part="value">0%</div>
    </div>
    <div class="track" part="track">
      <div class="fill" part="fill"></div>
    </div>
  </div>
`;

export class NdsProgressBar extends HTMLElement {
  static get observedAttributes() {
    return ['loading-text', 'max', 'show-percentage', 'value'];
  }

  private _labelEl: HTMLElement | null = null;
  private _valueEl: HTMLElement | null = null;
  private _fillEl: HTMLElement | null = null;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._labelEl = root.querySelector('.label');
    this._valueEl = root.querySelector('.value');
    this._fillEl = root.querySelector('.fill');
  }

  connectedCallback() {
    ['loadingText', 'max', 'showPercentage', 'value'].forEach((prop) => this._upgradeProperty(prop));
    if (!this.hasAttribute('max')) this.setAttribute('max', '100');
    if (!this.hasAttribute('value')) this.setAttribute('value', '0');
    if (!this.hasAttribute('show-percentage')) this.setAttribute('show-percentage', 'true');
    this._sync();
  }

  attributeChangedCallback() {
    this._sync();
  }

  private _sync() {
    if (!this._labelEl || !this._valueEl || !this._fillEl) return;

    const loadingText = this.getAttribute('loading-text') ?? 'Loading, please wait...';
    const max = this._getMax();
    const value = this._getValue(max);
    const percentage = Math.round((value / max) * 100);

    this._labelEl.textContent = loadingText;
    this._valueEl.textContent = `${percentage}%`;
    this._fillEl.style.width = `${percentage}%`;
  }

  private _getMax() {
    const max = Number(this.getAttribute('max'));
    return Number.isFinite(max) && max > 0 ? max : 100;
  }

  private _getValue(max: number) {
    const value = Number(this.getAttribute('value'));
    if (!Number.isFinite(value)) return 0;
    return Math.min(max, Math.max(0, value));
  }

  private _upgradeProperty(prop: string) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = (this as any)[prop];
      delete (this as any)[prop];
      (this as any)[prop] = value;
    }
  }
}

if (!customElements.get('nds-progress-bar')) {
  customElements.define('nds-progress-bar', NdsProgressBar);
}
