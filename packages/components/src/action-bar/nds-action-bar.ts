import '../icon';

type ActionBarItem = {
  label: string;
};

const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-action-bar-bg: #1c1c1c;
      --nds-action-bar-border: rgba(255, 255, 255, 0.12);
      --nds-action-bar-divider: rgba(255, 255, 255, 0.12);
      --nds-action-bar-text: #f5f5f5;
      --nds-action-bar-icon: #f5f5f5;
      --nds-action-bar-shadow: 0 6px 16px rgba(0, 0, 0, 0.28);

      display: inline-flex;
      font-family: var(--font-family-base, system-ui, sans-serif);
    }

    :host-context([data-theme='light']) {
      --nds-action-bar-bg: #ffffff;
      --nds-action-bar-border: rgba(5, 5, 5, 0.12);
      --nds-action-bar-divider: rgba(5, 5, 5, 0.12);
      --nds-action-bar-text: #111827;
      --nds-action-bar-icon: #111827;
      --nds-action-bar-shadow: 0 6px 16px rgba(17, 24, 39, 0.12);
    }

    .bar {
      display: inline-flex;
      align-items: stretch;
      min-height: 52px;
      border-radius: 8px;
      border: 1px solid var(--nds-action-bar-border);
      background: var(--nds-action-bar-bg);
      box-shadow: var(--nds-action-bar-shadow);
      overflow: hidden;
    }

    button {
      appearance: none;
      border: 0;
      background: transparent;
      color: var(--nds-action-bar-text);
      min-width: 52px;
      padding: 0 14px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font: inherit;
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1;
      cursor: pointer;
      white-space: nowrap;
    }

    button + button {
      border-left: 1px solid var(--nds-action-bar-divider);
    }

    .label {
      color: var(--nds-action-bar-text);
    }

    .icon {
      display: inline-flex;
      color: var(--nds-action-bar-icon);
    }

    .icon nds-icon {
      color: currentColor;
    }

    :host([icon-position='left']) .content {
      flex-direction: row;
    }

    :host([icon-position='right']) .content,
    :host(:not([icon-position])) .content {
      flex-direction: row-reverse;
    }

    .content {
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    :host([icon-position='icon-only']) button {
      padding: 0 12px;
      min-width: 44px;
    }

    :host([icon-position='icon-only']) .label {
      display: none;
    }
  </style>
  <div class="bar" part="bar"></div>
`;

export class NdsActionBar extends HTMLElement {
  static get observedAttributes() {
    return ['icon-position', 'is-icon', 'items'];
  }

  private _barEl: HTMLDivElement | null = null;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._barEl = root.querySelector('.bar');
  }

  connectedCallback() {
    ['iconPosition', 'isIcon', 'items'].forEach((prop) => this._upgradeProperty(prop));
    if (!this.hasAttribute('icon-position')) this.setAttribute('icon-position', 'right');
    if (!this.hasAttribute('is-icon')) this.setAttribute('is-icon', 'true');
    this._render();
  }

  attributeChangedCallback() {
    this._render();
  }

  private _render() {
    if (!this._barEl) return;

    this._barEl.replaceChildren();
    const items = this._parseItems();
    const showIcon = this.getAttribute('is-icon') !== 'false';
    const iconPosition = this.getAttribute('icon-position') ?? 'right';

    items.forEach((item) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('part', 'item');

      if (iconPosition === 'icon-only') {
        button.setAttribute('aria-label', item.label);
      }

      const content = document.createElement('span');
      content.className = 'content';

      const label = document.createElement('span');
      label.className = 'label';
      label.textContent = item.label;
      content.appendChild(label);

      if (showIcon) {
        const iconWrap = document.createElement('span');
        iconWrap.className = 'icon';
        const icon = document.createElement('nds-icon');
        icon.setAttribute('variant', 'outlined');
        icon.setAttribute('size', 'sm');
        icon.setAttribute('label', 'add');
        icon.textContent = 'add';
        iconWrap.appendChild(icon);
        content.appendChild(iconWrap);
      }

      button.appendChild(content);
      this._barEl?.appendChild(button);
    });
  }

  private _parseItems(): ActionBarItem[] {
    const raw = this.getAttribute('items');
    if (!raw) {
      return [{ label: 'Label' }, { label: 'Label' }];
    }

    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [{ label: 'Label' }, { label: 'Label' }];
      return parsed
        .map((item) => {
          if (typeof item === 'string') return { label: item };
          if (item && typeof item.label === 'string') return { label: item.label };
          return null;
        })
        .filter((item): item is ActionBarItem => Boolean(item));
    } catch {
      return [{ label: 'Label' }, { label: 'Label' }];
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

if (!customElements.get('nds-action-bar')) {
  customElements.define('nds-action-bar', NdsActionBar);
}
