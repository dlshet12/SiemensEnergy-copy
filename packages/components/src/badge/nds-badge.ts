const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-badge-bg: var(--color-neutrals-500, #525252);
      --nds-badge-fg: var(--color-alphas-white-100, #FFFFFF);
      --nds-badge-accent: var(--color-neutrals-500, #525252);
      --nds-badge-border: transparent;

      display: inline-flex;
      font-family: var(--font-family-base, system-ui, sans-serif);
    }

    :host([variant='success']) {
      --nds-badge-bg: var(--color-green-500, #0C9A46);
      --nds-badge-accent: var(--color-green-500, #0C9A46);
    }

    :host([variant='error']) {
      --nds-badge-bg: var(--color-red-500, #E01F22);
      --nds-badge-accent: var(--color-red-500, #E01F22);
    }

    :host([variant='default']) {
      --nds-badge-bg: var(--color-neutrals-700, #2D2D2D);
      --nds-badge-accent: var(--color-neutrals-300, #ADADAD);
    }

    :host([variant='processing']) {
      --nds-badge-bg: var(--color-blue-500, #3388F0);
      --nds-badge-accent: var(--color-blue-500, #3388F0);
    }

    :host([variant='warning']) {
      --nds-badge-bg: var(--color-yellow-600, #C36400);
      --nds-badge-accent: var(--color-yellow-400, #FFBF00);
    }

    :host([variant='warning-disabled']) {
      --nds-badge-bg: var(--color-neutrals-500, #525252);
      --nds-badge-accent: var(--color-neutrals-400, #707070);
      --nds-badge-fg: var(--color-neutrals-200, #CACACA);
    }

    .badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      box-sizing: border-box;
      white-space: nowrap;
      font-weight: var(--font-weight-medium, 500);
      line-height: 1;
    }

    .filled {
      min-height: 18px;
      padding: 0 8px;
      border-radius: 999px;
      background: var(--nds-badge-bg);
      color: var(--nds-badge-fg);
      font-size: 0.6875rem;
    }

    :host([size='small']) .filled {
      min-height: 14px;
      padding: 0 6px;
      font-size: 0.5625rem;
    }

    .inline {
      color: var(--nds-badge-fg);
      font-size: 0.75rem;
    }

    .dot-marker {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      background: var(--nds-badge-accent);
      flex: 0 0 auto;
    }

    .h-line {
      width: 12px;
      height: 2px;
      background: var(--nds-badge-accent);
      border-radius: 999px;
      flex: 0 0 auto;
    }

    .v-line {
      width: 2px;
      height: 12px;
      background: var(--nds-badge-accent);
      border-radius: 999px;
      flex: 0 0 auto;
    }

    .notification {
      min-width: 18px;
      height: 18px;
      padding: 0 6px;
      border-radius: 999px;
      background: var(--color-red-500, #E01F22);
      color: var(--color-alphas-white-100, #FFFFFF);
      font-size: 0.625rem;
      font-weight: var(--font-weight-bold, 700);
    }

    :host([notification-size='1digit-small']) .notification,
    :host([notification-size='2digit-small']) .notification {
      min-width: 14px;
      height: 14px;
      padding: 0 4px;
      font-size: 0.5625rem;
    }

    .label {
      display: none;
    }
  </style>
  <span class="badge filled" part="badge">
    <span class="dot-marker" part="dot"></span>
    <span class="h-line" part="horizontal-line"></span>
    <span class="v-line" part="vertical-line"></span>
    <span class="label" part="label"></span>
  </span>
`;

export class NdsBadge extends HTMLElement {
  static get observedAttributes() {
    return ['count', 'label', 'notification-size', 'size', 'type', 'variant'];
  }

  private _rootBadge: HTMLSpanElement | null = null;
  private _labelEl: HTMLSpanElement | null = null;
  private _dotEl: HTMLSpanElement | null = null;
  private _hLineEl: HTMLSpanElement | null = null;
  private _vLineEl: HTMLSpanElement | null = null;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._rootBadge = root.querySelector('.badge');
    this._labelEl = root.querySelector('.label');
    this._dotEl = root.querySelector('.dot-marker');
    this._hLineEl = root.querySelector('.h-line');
    this._vLineEl = root.querySelector('.v-line');
  }

  connectedCallback() {
    ['count', 'label', 'notificationSize', 'size', 'type', 'variant'].forEach((prop) => this._upgradeProperty(prop));
    if (!this.hasAttribute('variant')) this.setAttribute('variant', 'default');
    if (!this.hasAttribute('type')) this.setAttribute('type', 'filled');
    if (!this.hasAttribute('size')) this.setAttribute('size', 'medium');
    this._sync();
  }

  attributeChangedCallback() {
    this._sync();
  }

  private _sync() {
    if (!this._rootBadge || !this._labelEl || !this._dotEl || !this._hLineEl || !this._vLineEl) return;

    const count = this.getAttribute('count');
    const type = this.getAttribute('type') ?? 'filled';
    const label = this.getAttribute('label') ?? '';

    this._dotEl.style.display = 'none';
    this._hLineEl.style.display = 'none';
    this._vLineEl.style.display = 'none';
    this._labelEl.style.display = 'none';

    if (count !== null) {
      this._rootBadge.className = 'badge notification';
      this._rootBadge.textContent = count;
      return;
    }

    this._rootBadge.textContent = '';

    if (type === 'filled') {
      this._rootBadge.className = 'badge filled';
      this._labelEl.style.display = 'inline';
      this._labelEl.textContent = label || 'Badge';
      this._rootBadge.appendChild(this._labelEl);
      return;
    }

    this._rootBadge.className = 'badge inline';

    if (type === 'dot') {
      this._dotEl.style.display = 'inline-flex';
      this._rootBadge.appendChild(this._dotEl);
    }

    if (type === 'horizontal-line') {
      this._hLineEl.style.display = 'inline-flex';
      this._rootBadge.appendChild(this._hLineEl);
    }

    if (type === 'vertical-line') {
      this._vLineEl.style.display = 'inline-flex';
      this._rootBadge.appendChild(this._vLineEl);
    }

    this._labelEl.style.display = 'inline';
    this._labelEl.textContent = label || 'Badge';
    this._rootBadge.appendChild(this._labelEl);
  }

  private _upgradeProperty(prop: string) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = (this as any)[prop];
      delete (this as any)[prop];
      (this as any)[prop] = value;
    }
  }
}

if (!customElements.get('nds-badge')) {
  customElements.define('nds-badge', NdsBadge);
}
