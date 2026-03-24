const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-checkbox-border: var(--color-neutrals-400, #707070);
      --nds-checkbox-bg: transparent;
      --nds-checkbox-icon: transparent;
      --nds-checkbox-label: var(--color-neutrals-950, #050505);
      --nds-checkbox-marker: var(--nds-checkbox-label);
      --nds-checkbox-size: 16px;

      display: inline-flex;
      font-family: var(--font-family-base, system-ui, sans-serif);
      color: var(--nds-checkbox-label);
    }

    :host([theme='dark']) {
      --nds-checkbox-border: var(--color-neutrals-200, #CACACA);
      --nds-checkbox-label: var(--color-alphas-white-100, #FFFFFF);
      --nds-checkbox-marker: var(--nds-checkbox-label);
    }

    :host([theme='light']) {
      --nds-checkbox-border: var(--color-neutrals-500, #525252);
      --nds-checkbox-label: var(--color-neutrals-950, #050505);
      --nds-checkbox-marker: var(--nds-checkbox-label);
    }

    :host([state='hover']) {
      --nds-checkbox-border: var(--color-purple-500, #824ACE);
    }

    :host([checked]),
    :host([indeterminate]) {
      --nds-checkbox-border: var(--color-purple-500, #824ACE);
      --nds-checkbox-bg: var(--color-purple-500, #824ACE);
      --nds-checkbox-icon: var(--color-alphas-white-100, #FFFFFF);
    }

    :host([state='error']) {
      --nds-checkbox-border: var(--color-red-500, #E01F22);
      --nds-checkbox-label: var(--color-red-500, #E01F22);
      --nds-checkbox-marker: var(--nds-checkbox-label);
    }

    :host([readonly]) {
      --nds-checkbox-border: var(--color-neutrals-500, #525252);
      --nds-checkbox-bg: var(--color-neutrals-500, #525252);
      --nds-checkbox-icon: var(--color-alphas-white-100, #FFFFFF);
      --nds-checkbox-marker: var(--nds-checkbox-label);
    }

    :host([disabled]) {
      --nds-checkbox-border: var(--color-neutrals-300, #A3A3A3);
      --nds-checkbox-bg: var(--color-neutrals-300, #A3A3A3);
      --nds-checkbox-icon: var(--color-neutrals-100, #E6E6E6);
      --nds-checkbox-label: var(--color-neutrals-400, #707070);
      --nds-checkbox-marker: var(--nds-checkbox-label);
      opacity: 0.72;
      cursor: not-allowed;
    }

    :host([state='focus']) .indicator,
    input:focus-visible + .indicator {
      box-shadow: 0 0 0 3px rgba(130, 74, 206, 0.26);
    }

    label {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      user-select: none;
      font-size: 0.875rem;
      line-height: 1.4;
    }

    :host([disabled]) label,
    :host([readonly]) label {
      cursor: default;
    }

    input {
      position: absolute;
      opacity: 0;
      width: 1px;
      height: 1px;
      pointer-events: none;
    }

    .indicator {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--nds-checkbox-size);
      height: var(--nds-checkbox-size);
      box-sizing: border-box;
      border-radius: 2px;
      border: 1.5px solid var(--nds-checkbox-border);
      background: var(--nds-checkbox-bg);
      transition:
        border-color 150ms ease-out,
        background 150ms ease-out,
        box-shadow 150ms ease-out,
        opacity 150ms ease-out;
      flex: 0 0 auto;
    }

    .indicator::before,
    .indicator::after {
      content: '';
      position: absolute;
      opacity: 0;
      transition: opacity 120ms ease-out;
      background: var(--nds-checkbox-icon);
    }

    :host([checked]) .indicator::before {
      width: 4px;
      height: 8px;
      border-right: 2px solid var(--nds-checkbox-icon);
      border-bottom: 2px solid var(--nds-checkbox-icon);
      transform: rotate(45deg) translate(-1px, -1px);
      background: transparent;
      opacity: 1;
    }

    :host([indeterminate]) .indicator::after {
      width: 8px;
      height: 2px;
      opacity: 1;
    }

    .label-text {
      color: var(--nds-checkbox-label);
    }

    .marker {
      display: inline-flex;
      width: 12px;
      height: 17px;
      color: var(--nds-checkbox-marker);
      flex: 0 0 auto;
    }

    .marker svg {
      display: block;
      width: 100%;
      height: 100%;
    }
  </style>
  <label part="label">
    <input part="input" type="checkbox" />
    <span class="indicator" part="indicator" aria-hidden="true"></span>
    <span class="marker" part="marker" aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="17" viewBox="0 0 12 17" fill="none">
        <path d="M5.83333 0C2.60833 0 0 2.60833 0 5.83333C0 10.2083 5.83333 16.6667 5.83333 16.6667C5.83333 16.6667 11.6667 10.2083 11.6667 5.83333C11.6667 2.60833 9.05833 0 5.83333 0ZM1.66667 5.83333C1.66667 3.53333 3.53333 1.66667 5.83333 1.66667C8.13333 1.66667 10 3.53333 10 5.83333C10 8.23333 7.6 11.825 5.83333 14.0667C4.1 11.8417 1.66667 8.20833 1.66667 5.83333Z" fill="currentColor"/>
        <path d="M5.83333 7.91667C6.98393 7.91667 7.91667 6.98393 7.91667 5.83333C7.91667 4.68274 6.98393 3.75 5.83333 3.75C4.68274 3.75 3.75 4.68274 3.75 5.83333C3.75 6.98393 4.68274 7.91667 5.83333 7.91667Z" fill="currentColor"/>
      </svg>
    </span>
    <span class="label-text" part="text"><slot></slot></span>
  </label>
`;

export class NdsCheckbox extends HTMLElement {
  static get observedAttributes() {
    return ['checked', 'disabled', 'indeterminate', 'label', 'readonly', 'state', 'theme'];
  }

  private _input: HTMLInputElement | null = null;
  private _labelText: HTMLSpanElement | null = null;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._input = root.querySelector('input');
    this._labelText = root.querySelector('.label-text');
    this._handleChange = this._handleChange.bind(this);
    this._handleClick = this._handleClick.bind(this);
  }

  connectedCallback() {
    ['checked', 'disabled', 'indeterminate', 'label', 'readonly', 'state', 'theme'].forEach((prop) => this._upgradeProperty(prop));
    this._input?.addEventListener('change', this._handleChange);
    this._input?.addEventListener('click', this._handleClick);
    if (!this.hasAttribute('theme')) this.setAttribute('theme', 'light');
    this._syncInput();
    this._syncLabel();
  }

  disconnectedCallback() {
    this._input?.removeEventListener('change', this._handleChange);
    this._input?.removeEventListener('click', this._handleClick);
  }

  attributeChangedCallback(name: string) {
    if (name === 'label') {
      this._syncLabel();
      return;
    }

    this._syncInput();
  }

  private _syncInput() {
    if (!this._input) return;

    const disabled = this.hasAttribute('disabled');
    const readOnly = this.hasAttribute('readonly');
    const checked = this.hasAttribute('checked');
    const indeterminate = this.hasAttribute('indeterminate');

    this._input.disabled = disabled;
    this._input.checked = checked;
    this._input.indeterminate = indeterminate;
    this._input.setAttribute('aria-readonly', String(readOnly));
  }

  private _syncLabel() {
    if (!this._labelText) return;

    const hasSlottedText = this.textContent?.trim();
    if (!hasSlottedText) {
      this._labelText.textContent = this.getAttribute('label') ?? 'Checkbox Text';
    }
  }

  private _handleClick(event: MouseEvent) {
    if (!this._input) return;
    if (this.hasAttribute('readonly')) {
      event.preventDefault();
      this._input.checked = this.hasAttribute('checked');
      this._input.indeterminate = this.hasAttribute('indeterminate');
    }
  }

  private _handleChange() {
    if (!this._input || this.hasAttribute('readonly')) return;

    if (this._input.checked) {
      this.setAttribute('checked', '');
    } else {
      this.removeAttribute('checked');
    }

    this.removeAttribute('indeterminate');
  }

  private _upgradeProperty(prop: string) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = (this as any)[prop];
      delete (this as any)[prop];
      (this as any)[prop] = value;
    }
  }
}

if (!customElements.get('nds-checkbox')) {
  customElements.define('nds-checkbox', NdsCheckbox);
}
