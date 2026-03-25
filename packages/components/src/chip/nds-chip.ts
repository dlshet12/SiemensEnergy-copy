import '../avatar';
import '../badge';
import '../icon';

const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-chip-bg: transparent;
      --nds-chip-border: var(--color-neutrals-400, #707070);
      --nds-chip-color: var(--color-alphas-white-100, #FFFFFF);
      --nds-chip-accent: var(--color-alphas-white-100, #FFFFFF);
      --nds-chip-height: 28px;
      --nds-chip-padding-x: 12px;
      --nds-chip-gap: 8px;

      display: inline-flex;
      font-family: var(--font-family-base, system-ui, sans-serif);
      vertical-align: middle;
    }

    :host(:not([data-theme='dark'])) {
      --nds-chip-color: var(--color-neutrals-900, #111827);
      --nds-chip-accent: var(--color-neutrals-900, #111827);
    }

    :host-context([data-theme='dark']) {
      --nds-chip-color: var(--color-alphas-white-100, #FFFFFF);
      --nds-chip-accent: var(--color-alphas-white-100, #FFFFFF);
    }

    :host-context([data-theme='light']) {
      --nds-chip-color: var(--color-neutrals-900, #111827);
      --nds-chip-accent: var(--color-neutrals-900, #111827);
    }

    :host([size='small']) {
      --nds-chip-height: 24px;
      --nds-chip-padding-x: 10px;
      --nds-chip-gap: 6px;
    }

    :host([state='selected']) {
      --nds-chip-bg: var(--color-purple-500, #824ACE);
      --nds-chip-border: var(--color-purple-500, #824ACE);
      --nds-chip-color: var(--color-alphas-white-100, #FFFFFF);
      --nds-chip-accent: var(--color-alphas-white-100, #FFFFFF);
    }

    :host([state='hover']) {
      --nds-chip-border: var(--color-purple-500, #824ACE);
      --nds-chip-color: var(--color-alphas-white-100, #FFFFFF);
      --nds-chip-accent: var(--color-purple-300, #BE91FA);
    }

    :host([state='error']) {
      --nds-chip-border: var(--color-red-500, #E01F22);
      --nds-chip-color: var(--color-red-400, #F36757);
      --nds-chip-accent: var(--color-red-400, #F36757);
    }

    :host([state='info']) {
      --nds-chip-border: var(--color-blue-500, #3388F0);
      --nds-chip-color: var(--color-blue-400, #4C99F5);
      --nds-chip-accent: var(--color-blue-400, #4C99F5);
    }

    .chip {
      min-height: var(--nds-chip-height);
      padding: 0 var(--nds-chip-padding-x);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--nds-chip-gap);
      border-radius: 999px;
      border: 1px solid var(--nds-chip-border);
      background: var(--nds-chip-bg);
      color: var(--nds-chip-color);
      box-sizing: border-box;
      font-size: 0.8125rem;
      font-weight: var(--font-weight-regular, 400);
      line-height: 1;
      white-space: nowrap;
    }

    :host([size='small']) .chip {
      font-size: 0.75rem;
    }

    a.chip {
      text-decoration: none;
      color: var(--nds-chip-color);
    }

    .prefix,
    .suffix {
      display: none;
      align-items: center;
      justify-content: center;
      color: var(--nds-chip-accent);
      flex: 0 0 auto;
    }

    .prefix nds-icon,
    .suffix nds-icon {
      color: currentColor;
    }

    :host([variant='filter']) .prefix,
    :host([variant='avatar']) .prefix,
    :host([variant='avatar-closable']) .prefix,
    :host([variant='closable']) .suffix,
    :host([variant='avatar-closable']) .suffix {
      display: inline-flex;
    }

    :host([variant='number-badge']) .suffix {
      display: inline-flex;
    }

    .avatar-slot nds-avatar {
      --nds-avatar-bg: var(--color-neutrals-500, #525252);
      margin-left: -4px;
    }

    :host([state='selected']) .avatar-slot nds-avatar {
      --nds-avatar-bg: rgba(0, 0, 0, 0.18);
    }

    .label {
      display: inline-flex;
      align-items: center;
      color: var(--nds-chip-color);
      opacity: 1;
      line-height: 1;
      font-weight: inherit;
      text-rendering: optimizeLegibility;
    }
  </style>
  <a class="chip" part="chip">
    <span class="prefix icon-prefix" part="prefix-icon">
      <nds-icon variant="outlined" size="sm" label="chip icon">tune</nds-icon>
    </span>
    <span class="prefix avatar-slot" part="prefix-avatar">
      <nds-avatar variant="image" size="xs" alt="Chip avatar"></nds-avatar>
    </span>
    <span class="label" part="label"></span>
    <span class="suffix close-slot" part="suffix-close">
      <nds-icon variant="outlined" size="sm" label="remove">close</nds-icon>
    </span>
    <span class="suffix badge-slot" part="suffix-badge">
      <nds-badge variant="default" type="filled" size="small" label="1"></nds-badge>
    </span>
  </a>
`;

export class NdsChip extends HTMLElement {
  static get observedAttributes() {
    return ['href', 'label', 'number-badge-count', 'number-badge-variant', 'size', 'state', 'variant'];
  }

  private _chipEl: HTMLAnchorElement | null = null;
  private _labelEl: HTMLSpanElement | null = null;
  private _iconEl: HTMLElement | null = null;
  private _avatarEl: HTMLElement | null = null;
  private _badgeEl: HTMLElement | null = null;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._chipEl = root.querySelector('.chip');
    this._labelEl = root.querySelector('.label');
    this._iconEl = root.querySelector('.icon-prefix nds-icon');
    this._avatarEl = root.querySelector('.avatar-slot nds-avatar');
    this._badgeEl = root.querySelector('.badge-slot nds-badge');
  }

  connectedCallback() {
    ['href', 'label', 'numberBadgeCount', 'numberBadgeVariant', 'size', 'state', 'variant'].forEach((prop) => this._upgradeProperty(prop));
    if (!this.hasAttribute('variant')) this.setAttribute('variant', 'basic');
    if (!this.hasAttribute('size')) this.setAttribute('size', 'medium');
    if (!this.hasAttribute('state')) this.setAttribute('state', 'default');
    this._sync();
  }

  attributeChangedCallback() {
    this._sync();
  }

  private _sync() {
    if (!this._chipEl || !this._labelEl || !this._iconEl || !this._avatarEl || !this._badgeEl) return;

    const label = this.getAttribute('label') ?? 'Label';
    const href = this.getAttribute('href');
    const variant = this.getAttribute('variant') ?? 'basic';
    const badgeCount = this.getAttribute('number-badge-count') ?? '1';
    const badgeVariant = this.getAttribute('number-badge-variant') ?? 'default';

    this._labelEl.textContent = label;

    if (href && variant === 'link') {
      this._chipEl.href = href;
    } else {
      this._chipEl.removeAttribute('href');
    }

    this._iconEl.textContent = variant === 'filter' ? 'tune' : 'person';
    this._iconEl.setAttribute('label', variant === 'filter' ? 'filter' : 'avatar');

    this._avatarEl.setAttribute('initials', 'EJ');
    this._avatarEl.setAttribute('variant', 'icon-profile');
    this._avatarEl.setAttribute('size', 'xs');
    this._avatarEl.setAttribute('show-badge', '');

    this._badgeEl.setAttribute('variant', badgeVariant);
    this._badgeEl.setAttribute('type', 'filled');
    this._badgeEl.setAttribute('size', 'small');
    this._badgeEl.setAttribute('label', badgeCount);
  }

  private _upgradeProperty(prop: string) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = (this as any)[prop];
      delete (this as any)[prop];
      (this as any)[prop] = value;
    }
  }
}

if (!customElements.get('nds-chip')) {
  customElements.define('nds-chip', NdsChip);
}
