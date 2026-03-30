type DropdownMenuOption = {
  id?: string;
  label: string;
  selected?: boolean;
  showCheckmark?: boolean;
  showIcon?: boolean;
  iconName?: string;
  focused?: boolean;
};

const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-dropdown-bg: #1b1b1b;
      --nds-dropdown-border: rgba(255, 255, 255, 0.12);
      --nds-dropdown-divider: rgba(255, 255, 255, 0.06);
      --nds-dropdown-text: #ffffff;
      --nds-dropdown-muted: rgba(255, 255, 255, 0.7);
      --nds-dropdown-hover: rgba(255, 255, 255, 0.04);
      --nds-dropdown-focus: rgba(255, 255, 255, 0.05);
      --nds-dropdown-active: #8f53e8;
      --nds-dropdown-width: 320px;
      --nds-dropdown-max-height: 308px;
      --nds-dropdown-row-height: 40px;

      display: inline-block;
      color: var(--nds-dropdown-text);
      font-family: var(--font-family-base, system-ui, sans-serif);
    }

    :host([size='sm']) {
      --nds-dropdown-width: 270px;
      --nds-dropdown-max-height: 260px;
      --nds-dropdown-row-height: 36px;
    }

    :host([size='lg']) {
      --nds-dropdown-width: 360px;
      --nds-dropdown-max-height: 360px;
      --nds-dropdown-row-height: 44px;
    }

    .menu {
      width: var(--nds-dropdown-width);
      background: var(--nds-dropdown-bg);
      border: 1px solid var(--nds-dropdown-border);
      border-radius: 6px;
      box-sizing: border-box;
      overflow: hidden;
    }

    .clear-all {
      width: 100%;
      border: 0;
      background: transparent;
      color: var(--nds-dropdown-active);
      text-align: left;
      padding: 16px 18px 10px;
      font-size: 13px;
      line-height: 1.2;
      cursor: pointer;
      font-family: inherit;
    }

    .list {
      max-height: var(--nds-dropdown-max-height);
      overflow-y: auto;
      scrollbar-color: rgba(255, 255, 255, 0.28) transparent;
      scrollbar-width: thin;
    }

    .list::-webkit-scrollbar {
      width: 10px;
    }

    .list::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.24);
      border-radius: 999px;
    }

    .option {
      width: 100%;
      min-height: var(--nds-dropdown-row-height);
      padding: 0 14px;
      border: 0;
      border-top: 1px solid transparent;
      border-bottom: 1px solid transparent;
      background: transparent;
      color: var(--nds-dropdown-text);
      display: flex;
      align-items: center;
      gap: 12px;
      text-align: left;
      cursor: pointer;
      font: inherit;
      box-sizing: border-box;
    }

    .option:hover {
      background: var(--nds-dropdown-hover);
    }

    .option.focused {
      background: var(--nds-dropdown-focus);
    }

    .option + .option {
      border-top-color: var(--nds-dropdown-divider);
    }

    .checkbox {
      width: 22px;
      display: inline-flex;
      justify-content: center;
      flex: 0 0 22px;
    }

    .checkbox-box {
      width: 18px;
      height: 18px;
      border-radius: 4px;
      border: 2px solid rgba(255, 255, 255, 0.9);
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      font-size: 13px;
      line-height: 1;
      font-weight: 700;
    }

    .checkbox-box.selected {
      background: var(--nds-dropdown-active);
      border-color: var(--nds-dropdown-active);
    }

    .icon {
      width: 18px;
      height: 18px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: rgba(255, 255, 255, 0.92);
      flex: 0 0 18px;
    }

    .icon svg {
      width: 16px;
      height: 16px;
      display: block;
      stroke: currentColor;
      fill: none;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .label {
      font-size: 15px;
      line-height: 1.25;
      color: var(--nds-dropdown-text);
      min-width: 0;
    }

    :host([simple]) .option.selected .label {
      color: var(--nds-dropdown-active);
    }
  </style>
  <div class="menu" part="menu">
    <button class="clear-all" type="button" part="clear-all">Clear all</button>
    <div class="list" part="list"></div>
  </div>
`;

export class NdsDropdownMenu extends HTMLElement {
  static get observedAttributes() {
    return ['options', 'show-clear-all', 'size', 'simple'];
  }

  private _list: HTMLDivElement | null = null;
  private _clearAll: HTMLButtonElement | null = null;
  private _options: DropdownMenuOption[] = [];

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._list = root.querySelector('.list');
    this._clearAll = root.querySelector('.clear-all');
    this._handleListClick = this._handleListClick.bind(this);
    this._handleClearAll = this._handleClearAll.bind(this);
  }

  connectedCallback() {
    ['options', 'showClearAll', 'size', 'simple'].forEach((prop) => this._upgradeProperty(prop));
    if (!this.hasAttribute('size')) this.setAttribute('size', 'md');
    this._list?.addEventListener('click', this._handleListClick);
    this._clearAll?.addEventListener('click', this._handleClearAll);
    this._sync();
  }

  disconnectedCallback() {
    this._list?.removeEventListener('click', this._handleListClick);
    this._clearAll?.removeEventListener('click', this._handleClearAll);
  }

  attributeChangedCallback() {
    this._sync();
  }

  private _sync() {
    if (!this._list || !this._clearAll) return;

    this._options = this._parseOptions();
    this._clearAll.hidden = !this.hasAttribute('show-clear-all');
    this._renderOptions();
  }

  private _parseOptions() {
    const raw = this.getAttribute('options');
    if (!raw) return [];

    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private _renderOptions() {
    if (!this._list) return;

    this._list.innerHTML = '';

    this._options.forEach((option, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `option${option.focused ? ' focused' : ''}${option.selected ? ' selected' : ''}`;
      button.dataset.index = String(index);

      if (!this.hasAttribute('simple')) {
        const checkbox = document.createElement('span');
        checkbox.className = 'checkbox';

        if (option.showCheckmark) {
          const box = document.createElement('span');
          box.className = `checkbox-box${option.selected ? ' selected' : ''}`;
          box.textContent = option.selected ? '✓' : '';
          checkbox.appendChild(box);
        }

        button.appendChild(checkbox);
      }

      if (option.showIcon) {
        const icon = document.createElement('span');
        icon.className = 'icon';
        icon.innerHTML = this._getIconSvg(option.iconName ?? 'place');
        button.appendChild(icon);
      }

      const label = document.createElement('span');
      label.className = 'label';
      label.textContent = option.label;
      button.appendChild(label);

      this._list.appendChild(button);
    });
  }

  private _handleListClick(event: Event) {
    const target = event.target as HTMLElement | null;
    const button = target?.closest('.option') as HTMLButtonElement | null;
    if (!button) return;

    const index = Number(button.dataset.index);
    if (Number.isNaN(index) || !this._options[index]) return;

    const option = this._options[index];
    option.selected = !option.selected;
    this.setAttribute('options', JSON.stringify(this._options));

    this.dispatchEvent(
      new CustomEvent('option-select', {
        bubbles: true,
        composed: true,
        detail: { option, index, options: this._options }
      })
    );
  }

  private _handleClearAll() {
    this._options = this._options.map((option) => ({ ...option, selected: false }));
    this.setAttribute('options', JSON.stringify(this._options));

    this.dispatchEvent(
      new CustomEvent('clear-all', {
        bubbles: true,
        composed: true,
        detail: { options: this._options }
      })
    );
  }

  private _getIconSvg(iconName: string) {
    if (iconName === 'home') {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.5 12 4l8 6.5"></path><path d="M7 10v9h10v-9"></path></svg>';
    }

    if (iconName === 'search') {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"></circle><path d="m20 20-4.2-4.2"></path></svg>';
    }

    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s6-5.33 6-10a6 6 0 1 0-12 0c0 4.67 6 10 6 10Z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>';
  }

  private _upgradeProperty(prop: string) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = (this as any)[prop];
      delete (this as any)[prop];
      (this as any)[prop] = value;
    }
  }
}

if (!customElements.get('nds-dropdown-menu')) {
  customElements.define('nds-dropdown-menu', NdsDropdownMenu);
}
