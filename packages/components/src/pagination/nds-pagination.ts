import '../icon';

type PageToken = number | 'ellipsis';

const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-pagination-size: 32px;
      --nds-pagination-font-size: 0.8125rem;
      --nds-pagination-border: rgba(255, 255, 255, 0.16);
      --nds-pagination-text: rgba(255, 255, 255, 0.92);
      --nds-pagination-muted: rgba(255, 255, 255, 0.52);
      --nds-pagination-bg: transparent;
      --nds-pagination-active-bg: rgba(130, 74, 206, 0.16);
      --nds-pagination-active-border: #c084fc;
      --nds-pagination-gap: 10px;

      display: inline-flex;
      font-family: var(--font-family-base, system-ui, sans-serif);
      color: var(--nds-pagination-text);
    }

    :host([size='small']) {
      --nds-pagination-size: 28px;
      --nds-pagination-font-size: 0.75rem;
      --nds-pagination-gap: 8px;
    }

    :host([size='large']) {
      --nds-pagination-size: 36px;
      --nds-pagination-font-size: 0.875rem;
      --nds-pagination-gap: 12px;
    }

    :host-context([data-theme='light']) {
      --nds-pagination-border: rgba(17, 24, 39, 0.16);
      --nds-pagination-text: #111827;
      --nds-pagination-muted: rgba(17, 24, 39, 0.42);
      --nds-pagination-active-bg: rgba(130, 74, 206, 0.08);
      --nds-pagination-active-border: #824ace;
    }

    .root {
      display: inline-flex;
      align-items: center;
      gap: var(--nds-pagination-gap);
    }

    button,
    .page,
    .ellipsis {
      width: var(--nds-pagination-size);
      height: var(--nds-pagination-size);
      border-radius: 4px;
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: var(--nds-pagination-font-size);
      line-height: 1;
      font-family: inherit;
    }

    button,
    .page {
      border: 1px solid var(--nds-pagination-border);
      background: var(--nds-pagination-bg);
      color: var(--nds-pagination-text);
    }

    button {
      appearance: none;
      cursor: pointer;
      padding: 0;
    }

    button:hover:not(:disabled),
    .page:hover {
      border-color: #c084fc;
    }

    .page.active {
      border-color: var(--nds-pagination-active-border);
      background: var(--nds-pagination-active-bg);
      color: #ffffff;
    }

    :host-context([data-theme='light']) .page.active {
      color: #824ace;
    }

    .icon-button {
      color: var(--nds-pagination-text);
    }

    .icon-button nds-icon {
      color: currentColor;
    }

    .ellipsis {
      color: var(--nds-pagination-muted);
    }

    button:disabled,
    :host([disabled]) button,
    :host([disabled]) .page {
      opacity: 0.36;
      cursor: not-allowed;
      pointer-events: none;
    }
  </style>
  <div class="root" part="root"></div>
`;

export class NdsPagination extends HTMLElement {
  static get observedAttributes() {
    return ['disabled', 'size', 'total', 'value'];
  }

  private _rootEl: HTMLElement | null = null;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._rootEl = root.querySelector('.root');
  }

  connectedCallback() {
    ['disabled', 'size', 'total', 'value'].forEach((prop) => this._upgradeProperty(prop));
    if (!this.hasAttribute('size')) this.setAttribute('size', 'medium');
    if (!this.hasAttribute('total')) this.setAttribute('total', '7');
    if (!this.hasAttribute('value')) this.setAttribute('value', '1');
    this._render();
  }

  attributeChangedCallback() {
    this._render();
  }

  private _render() {
    if (!this._rootEl) return;
    const rootEl = this._rootEl;
    rootEl.replaceChildren();

    const total = this._getTotal();
    const value = this._getValue(total);
    const disabled = this.hasAttribute('disabled');
    const tokens = this._getTokens(total, value);

    rootEl.appendChild(this._createIconButton('chevron_left', value <= 1 || disabled, () => this._setValue(value - 1)));

    tokens.forEach((token) => {
      if (token === 'ellipsis') {
        const ellipsis = document.createElement('span');
        ellipsis.className = 'ellipsis';
        ellipsis.textContent = '...';
        rootEl.appendChild(ellipsis);
        return;
      }

      const button = document.createElement('button');
      button.type = 'button';
      button.className = `page${token === value ? ' active' : ''}`;
      button.textContent = String(token);
      button.disabled = disabled;
      button.addEventListener('click', () => this._setValue(token));
      rootEl.appendChild(button);
    });

    rootEl.appendChild(this._createIconButton('chevron_right', value >= total || disabled, () => this._setValue(value + 1)));
  }

  private _createIconButton(iconName: string, disabled: boolean, onClick: () => void) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'icon-button';
    button.disabled = disabled;
    button.addEventListener('click', onClick);

    const icon = document.createElement('nds-icon');
    icon.setAttribute('variant', 'outlined');
    icon.setAttribute('size', 'sm');
    icon.setAttribute('label', iconName.replace('_', ' '));
    icon.textContent = iconName;
    button.appendChild(icon);

    return button;
  }

  private _getTokens(total: number, value: number): PageToken[] {
    if (total <= 7) {
      return Array.from({ length: total }, (_, index) => index + 1);
    }

    if (value <= 4) {
      return [1, 2, 3, 4, 5, 'ellipsis', total];
    }

    if (value >= total - 3) {
      return [1, 'ellipsis', total - 4, total - 3, total - 2, total - 1, total];
    }

    return [1, 'ellipsis', value - 1, value, value + 1, 'ellipsis', total];
  }

  private _getTotal() {
    const total = Number(this.getAttribute('total'));
    return Number.isFinite(total) ? Math.max(1, Math.floor(total)) : 7;
  }

  private _getValue(total: number) {
    const value = Number(this.getAttribute('value'));
    if (!Number.isFinite(value)) return 1;
    return Math.min(total, Math.max(1, Math.floor(value)));
  }

  private _setValue(nextValue: number) {
    const total = this._getTotal();
    const clamped = Math.min(total, Math.max(1, nextValue));
    this.setAttribute('value', String(clamped));
    this.dispatchEvent(
      new CustomEvent('change', {
        detail: { value: clamped },
        bubbles: true,
        composed: true
      })
    );
  }

  private _upgradeProperty(prop: string) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = (this as any)[prop];
      delete (this as any)[prop];
      (this as any)[prop] = value;
    }
  }
}

if (!customElements.get('nds-pagination')) {
  customElements.define('nds-pagination', NdsPagination);
}
