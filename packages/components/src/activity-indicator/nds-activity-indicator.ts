const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-activity-size: 32px;
      --nds-activity-track: var(--color-neutrals-300, #ADADAD);
      --nds-activity-indicator: var(--color-purple-500, #824ACE);
      --nds-activity-label: var(--color-neutrals-500, #525252);
      --nds-activity-stroke: 4px;

      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      font-family: var(--font-family-base, system-ui, sans-serif);
      color: var(--nds-activity-label);
    }

    :host([size='small']) {
      --nds-activity-size: 12px;
      --nds-activity-stroke: 2px;
    }

    :host([size='medium']) {
      --nds-activity-size: 20px;
      --nds-activity-stroke: 3px;
    }

    :host([size='large']) {
      --nds-activity-size: 28px;
      --nds-activity-stroke: 4px;
    }

    :host([size='xlarge']) {
      --nds-activity-size: 40px;
      --nds-activity-stroke: 5px;
    }

    .spinner {
      width: var(--nds-activity-size);
      height: var(--nds-activity-size);
      border-radius: 999px;
      border: var(--nds-activity-stroke) solid var(--nds-activity-track);
      border-top-color: var(--nds-activity-indicator);
      box-sizing: border-box;
      animation: nds-activity-spin 800ms linear infinite;
    }

    .label {
      font-size: 0.875rem;
      line-height: 1.4;
      color: var(--nds-activity-label);
    }

    :host([size='small']) .label {
      font-size: 0.625rem;
    }

    :host([size='medium']) .label {
      font-size: 0.75rem;
    }

    :host([size='large']) .label,
    :host([size='xlarge']) .label {
      font-size: 0.875rem;
    }

    :host(:not([label])) .label:empty {
      display: none;
    }

    @keyframes nds-activity-spin {
      from {
        transform: rotate(0deg);
      }

      to {
        transform: rotate(360deg);
      }
    }
  </style>
  <div class="spinner" part="spinner" aria-hidden="true"></div>
  <div class="label" part="label"></div>
`;

export class NdsActivityIndicator extends HTMLElement {
  static get observedAttributes() {
    return ['label', 'size'];
  }

  private _labelEl: HTMLDivElement | null = null;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._labelEl = root.querySelector('.label');
  }

  connectedCallback() {
    ['label', 'size'].forEach((prop) => this._upgradeProperty(prop));
    if (!this.hasAttribute('size')) this.setAttribute('size', 'large');
    this.setAttribute('role', 'status');
    this.setAttribute('aria-live', 'polite');
    this._syncLabel();
  }

  attributeChangedCallback(name: string) {
    if (name === 'label') this._syncLabel();
  }

  private _syncLabel() {
    if (!this._labelEl) return;
    const label = this.getAttribute('label') ?? '';
    this._labelEl.textContent = label;
    this.setAttribute('aria-label', label || 'Loading');
  }

  private _upgradeProperty(prop: string) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = (this as any)[prop];
      delete (this as any)[prop];
      (this as any)[prop] = value;
    }
  }
}

if (!customElements.get('nds-activity-indicator')) {
  customElements.define('nds-activity-indicator', NdsActivityIndicator);
}
