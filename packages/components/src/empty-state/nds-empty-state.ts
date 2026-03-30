import '../button';
import '../icon';

const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-empty-icon-circle: 56px;
      --nds-empty-icon-size: 26px;
      --nds-empty-gap: 16px;
      --nds-empty-copy-width: 220px;
      --nds-empty-icon-bg: rgba(255, 255, 255, 0.06);
      --nds-empty-icon-color: #ffffff;
      --nds-empty-text: #d8c7ff;

      display: inline-flex;
      font-family: var(--font-family-base, system-ui, sans-serif);
      color: var(--nds-empty-text);
    }

    :host([size='small']) {
      --nds-empty-icon-circle: 48px;
      --nds-empty-icon-size: 22px;
      --nds-empty-gap: 12px;
      --nds-empty-copy-width: 180px;
    }

    :host([size='large']) {
      --nds-empty-icon-circle: 68px;
      --nds-empty-icon-size: 30px;
      --nds-empty-gap: 18px;
      --nds-empty-copy-width: 260px;
    }

    :host-context([data-theme='light']) {
      --nds-empty-icon-bg: rgba(17, 24, 39, 0.06);
      --nds-empty-icon-color: #111827;
      --nds-empty-text: #374151;
    }

    .root {
      display: grid;
      justify-items: center;
      gap: var(--nds-empty-gap);
      text-align: center;
    }

    .icon-shell {
      width: var(--nds-empty-icon-circle);
      height: var(--nds-empty-icon-circle);
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--nds-empty-icon-bg);
    }

    .icon-shell nds-icon {
      color: var(--nds-empty-icon-color);
      --nds-icon-size: var(--nds-empty-icon-size);
    }

    .description {
      max-width: var(--nds-empty-copy-width);
      color: var(--nds-empty-text);
      font-size: 0.9375rem;
      line-height: 1.45;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
    }

    .secondary-action[hidden],
    .primary-action[hidden] {
      display: none;
    }
  </style>
  <div class="root" part="root">
    <div class="icon-shell" part="icon-shell">
      <nds-icon class="icon" variant="outlined" size="lg" label="empty state icon">folder</nds-icon>
    </div>
    <div class="description" part="description">No data to display.</div>
    <div class="actions" part="actions">
      <nds-button class="primary-action" variant="primary" size="medium" with-icon icon-name="add" hidden>Button</nds-button>
      <nds-button class="secondary-action" variant="secondary" size="medium" hidden>Learn More</nds-button>
    </div>
  </div>
`;

export class NdsEmptyState extends HTMLElement {
  static get observedAttributes() {
    return ['description', 'icon', 'primary-label', 'secondary-label', 'size'];
  }

  private _iconEl: HTMLElement | null = null;
  private _descriptionEl: HTMLElement | null = null;
  private _primaryActionEl: HTMLElement | null = null;
  private _secondaryActionEl: HTMLElement | null = null;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._iconEl = root.querySelector('.icon');
    this._descriptionEl = root.querySelector('.description');
    this._primaryActionEl = root.querySelector('.primary-action');
    this._secondaryActionEl = root.querySelector('.secondary-action');
  }

  connectedCallback() {
    ['description', 'icon', 'primaryLabel', 'secondaryLabel', 'size'].forEach((prop) => this._upgradeProperty(prop));
    if (!this.hasAttribute('size')) this.setAttribute('size', 'medium');
    this._sync();
  }

  attributeChangedCallback() {
    this._sync();
  }

  private _sync() {
    if (!this._iconEl || !this._descriptionEl || !this._primaryActionEl || !this._secondaryActionEl) return;

    const icon = this.getAttribute('icon') ?? 'folder';
    const description = this.getAttribute('description') ?? 'No data to display.';
    const primaryLabel = this.getAttribute('primary-label');
    const secondaryLabel = this.getAttribute('secondary-label');
    const size = this.getAttribute('size') ?? 'medium';
    const buttonSize = size === 'small' ? 'small' : size === 'large' ? 'large' : 'medium';

    this._iconEl.textContent = icon;
    this._iconEl.setAttribute('label', icon.replace(/_/g, ' '));
    this._descriptionEl.textContent = description;

    if (primaryLabel) {
      this._primaryActionEl.removeAttribute('hidden');
      this._primaryActionEl.textContent = primaryLabel;
      this._primaryActionEl.setAttribute('size', buttonSize);
    } else {
      this._primaryActionEl.setAttribute('hidden', '');
    }

    if (secondaryLabel) {
      this._secondaryActionEl.removeAttribute('hidden');
      this._secondaryActionEl.textContent = secondaryLabel;
      this._secondaryActionEl.setAttribute('size', buttonSize);
    } else {
      this._secondaryActionEl.setAttribute('hidden', '');
    }
  }

  private _upgradeProperty(prop: string) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = (this as any)[prop];
      delete (this as any)[prop];
      (this as any)[prop] = value;
    }
  }
}

if (!customElements.get('nds-empty-state')) {
  customElements.define('nds-empty-state', NdsEmptyState);
}
