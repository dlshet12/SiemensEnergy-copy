const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-connection-bg: #1c1c1c;
      --nds-connection-border: rgba(255, 255, 255, 0.12);
      --nds-connection-text: #ffffff;
      --nds-connection-muted: #bdbdbd;
      --nds-connection-connected: #00c853;
      --nds-connection-partial: #ffbf00;
      --nds-connection-down: #ff3b30;

      display: inline-flex;
      color: var(--nds-connection-text);
      font-family: var(--font-family-base, system-ui, sans-serif);
    }

    .chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 32px;
      padding: 0 12px;
      border-radius: 12px;
      border: 1px solid var(--nds-connection-border);
      background: var(--nds-connection-bg);
      color: var(--nds-connection-text);
      box-sizing: border-box;
      white-space: nowrap;
    }

    :host([variant='detail-timestamp']) .chip {
      display: grid;
      gap: 6px;
      justify-items: start;
      padding-top: 10px;
      padding-bottom: 10px;
    }

    .line {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }

    .icon {
      width: 10px;
      height: 10px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      font-size: 8px;
      line-height: 1;
      font-weight: 700;
      flex: 0 0 auto;
    }

    .label {
      font-size: 12px;
      line-height: 1.2;
      font-weight: 700;
      color: var(--nds-connection-text);
    }

    .detail {
      display: none;
      font-size: 12px;
      line-height: 1.2;
      color: var(--nds-connection-muted);
    }

    .timestamp {
      display: none;
      width: 100%;
      text-align: right;
      font-size: 11px;
      line-height: 1.2;
      color: var(--nds-connection-text);
    }

    :host([variant='detail']) .detail,
    :host([variant='detail-timestamp']) .detail {
      display: inline;
    }

    :host([variant='detail-timestamp']) .timestamp {
      display: block;
    }

    :host([status='connected']) .icon {
      background: var(--nds-connection-connected);
    }

    :host([status='partial']) .icon {
      background: var(--nds-connection-partial);
      color: #1d1d1d;
    }

    :host([status='down']) .icon {
      background: var(--nds-connection-down);
    }

    :host([clickable]) .chip {
      cursor: pointer;
      transition: transform 140ms ease-out, border-color 140ms ease-out;
    }

    :host([clickable]) .chip:hover {
      transform: translateY(-1px);
      border-color: rgba(255, 255, 255, 0.22);
    }
  </style>
  <button class="chip" type="button" part="chip">
    <span class="line">
      <span class="icon" part="icon"></span>
      <span class="label" part="label"></span>
      <span class="detail" part="detail"></span>
    </span>
    <span class="timestamp" part="timestamp"></span>
  </button>
`;

export class NdsConnectionStatus extends HTMLElement {
  static get observedAttributes() {
    return ['status', 'variant', 'detail-text', 'timestamp', 'clickable'];
  }

  private _chip: HTMLButtonElement | null = null;
  private _icon: HTMLSpanElement | null = null;
  private _label: HTMLSpanElement | null = null;
  private _detail: HTMLSpanElement | null = null;
  private _timestamp: HTMLSpanElement | null = null;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._chip = root.querySelector('.chip');
    this._icon = root.querySelector('.icon');
    this._label = root.querySelector('.label');
    this._detail = root.querySelector('.detail');
    this._timestamp = root.querySelector('.timestamp');
    this._handleClick = this._handleClick.bind(this);
  }

  connectedCallback() {
    ['status', 'variant', 'detailText', 'timestamp', 'clickable'].forEach((prop) => this._upgradeProperty(prop));
    if (!this.hasAttribute('status')) this.setAttribute('status', 'connected');
    if (!this.hasAttribute('variant')) this.setAttribute('variant', 'icon-only');
    this._chip?.addEventListener('click', this._handleClick);
    this._sync();
  }

  disconnectedCallback() {
    this._chip?.removeEventListener('click', this._handleClick);
  }

  attributeChangedCallback() {
    this._sync();
  }

  private _sync() {
    if (!this._icon || !this._label || !this._detail || !this._timestamp || !this._chip) return;

    const status = this.getAttribute('status') ?? 'connected';
    const detailText = this.getAttribute('detail-text') ?? '';
    const timestamp = this.getAttribute('timestamp') ?? '';
    const labelMap: Record<string, string> = {
      connected: 'Connected',
      partial: 'Partial',
      down: 'Down'
    };
    const iconMap: Record<string, string> = {
      connected: '✓',
      partial: '▲',
      down: '!'
    };

    this._label.textContent = labelMap[status] ?? 'Connected';
    this._icon.textContent = iconMap[status] ?? '✓';
    this._detail.textContent = detailText;
    this._timestamp.textContent = timestamp;
    this._chip.disabled = !this.hasAttribute('clickable');
  }

  private _handleClick() {
    if (!this.hasAttribute('clickable')) return;
    this.dispatchEvent(new CustomEvent('click', { bubbles: true, composed: true }));
  }

  private _upgradeProperty(prop: string) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = (this as any)[prop];
      delete (this as any)[prop];
      (this as any)[prop] = value;
    }
  }
}

if (!customElements.get('nds-connection-status')) {
  customElements.define('nds-connection-status', NdsConnectionStatus);
}
