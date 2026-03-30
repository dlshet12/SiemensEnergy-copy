const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-switch-track-off: var(--color-neutrals-0, #ffffff);
      --nds-switch-track-on: var(--color-purple-500, #824ace);
      --nds-switch-track-disabled: var(--color-neutrals-800, #2f2f2f);
      --nds-switch-thumb-off: var(--color-neutrals-500, #707070);
      --nds-switch-thumb-on: var(--color-neutrals-0, #ffffff);
      --nds-switch-thumb-disabled: var(--color-neutrals-500, #707070);
      --nds-switch-border: rgba(255, 255, 255, 0.16);
      --nds-switch-label: var(--color-neutrals-950, #050505);
      --nds-switch-icon-off: var(--color-neutrals-0, #ffffff);
      --nds-switch-icon-on: var(--color-purple-500, #824ace);
      --nds-switch-track-width: 48px;
      --nds-switch-track-height: 24px;
      --nds-switch-thumb-size: 18px;
      --nds-switch-thumb-offset: 3px;

      display: inline-flex;
      color: var(--nds-switch-label);
      font-family: var(--font-family-base, system-ui, sans-serif);
    }

    :host([size='mobile']) {
      --nds-switch-track-width: 38px;
      --nds-switch-track-height: 20px;
      --nds-switch-thumb-size: 14px;
      --nds-switch-thumb-offset: 3px;
    }

    :host([checked]) {
      --nds-switch-track-fill: var(--nds-switch-track-on);
      --nds-switch-thumb-fill: var(--nds-switch-thumb-on);
      --nds-switch-icon-color: var(--nds-switch-icon-on);
    }

    :host(:not([checked])) {
      --nds-switch-track-fill: var(--nds-switch-track-off);
      --nds-switch-thumb-fill: var(--nds-switch-thumb-off);
      --nds-switch-icon-color: var(--nds-switch-icon-off);
    }

    :host([disabled]) {
      --nds-switch-track-fill: var(--nds-switch-track-disabled);
      --nds-switch-thumb-fill: var(--nds-switch-thumb-disabled);
      --nds-switch-label: var(--color-neutrals-500, #707070);
      --nds-switch-icon-color: var(--color-neutrals-700, #525252);
      cursor: not-allowed;
      opacity: 0.9;
    }

    :host([state='hover']:not([disabled])) .track,
    label:hover .track {
      filter: brightness(0.96);
    }

    :host([state='focus']:not([disabled])) .track,
    input:focus-visible + .track {
      box-shadow: 0 0 0 3px rgba(130, 74, 206, 0.22);
    }

    :host([state='active']:not([disabled])) .thumb {
      transform: translateX(var(--nds-thumb-translate)) scale(0.94);
    }

    :host([checked]) {
      --nds-thumb-translate: calc(var(--nds-switch-track-width) - var(--nds-switch-thumb-size) - (var(--nds-switch-thumb-offset) * 2));
    }

    :host(:not([checked])) {
      --nds-thumb-translate: 0px;
    }

    label {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      user-select: none;
    }

    :host([disabled]) label {
      cursor: not-allowed;
    }

    input {
      position: absolute;
      opacity: 0;
      width: 1px;
      height: 1px;
      pointer-events: none;
    }

    .track {
      position: relative;
      display: inline-flex;
      align-items: center;
      width: var(--nds-switch-track-width);
      height: var(--nds-switch-track-height);
      border-radius: 999px;
      background: var(--nds-switch-track-fill);
      box-shadow: inset 0 0 0 1px var(--nds-switch-border);
      transition:
        background 150ms ease-out,
        box-shadow 150ms ease-out,
        filter 150ms ease-out;
      flex: 0 0 auto;
    }

    .thumb {
      position: absolute;
      left: var(--nds-switch-thumb-offset);
      top: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--nds-switch-thumb-size);
      height: var(--nds-switch-thumb-size);
      border-radius: 999px;
      background: var(--nds-switch-thumb-fill);
      transform: translateX(var(--nds-thumb-translate)) translateY(-50%);
      transition:
        transform 150ms ease-out,
        background 150ms ease-out;
      overflow: hidden;
    }

    .icon {
      display: none;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      color: var(--nds-switch-icon-color);
      font-size: 12px;
      line-height: 1;
      font-weight: 700;
    }

    :host([show-icon]) .icon {
      display: inline-flex;
    }

    :host([size='mobile']) .icon {
      font-size: 10px;
    }

    .label-text {
      color: var(--nds-switch-label);
      font-size: 0.875rem;
      line-height: 1.35;
      font-weight: 500;
    }

    :host(:not([label])) .label-text:empty,
    :host([label='']) .label-text {
      display: none;
    }

    :host-context([data-theme='dark']) {
      --nds-switch-label: var(--color-neutrals-0, #ffffff);
      --nds-switch-track-off: var(--color-neutrals-0, #ffffff);
      --nds-switch-border: rgba(255, 255, 255, 0.12);
    }
  </style>
  <label part="label">
    <input part="input" type="checkbox" role="switch" />
    <span class="track" part="track" aria-hidden="true">
      <span class="thumb" part="thumb">
        <span class="icon" part="icon"></span>
      </span>
    </span>
    <span class="label-text" part="text"><slot></slot></span>
  </label>
`;

export class NdsSwitch extends HTMLElement {
  static get observedAttributes() {
    return ['checked', 'disabled', 'label', 'show-icon', 'size', 'state'];
  }

  private _input: HTMLInputElement | null = null;
  private _labelText: HTMLSpanElement | null = null;
  private _iconEl: HTMLSpanElement | null = null;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._input = root.querySelector('input');
    this._labelText = root.querySelector('.label-text');
    this._iconEl = root.querySelector('.icon');
    this._handleChange = this._handleChange.bind(this);
  }

  connectedCallback() {
    ['checked', 'disabled', 'label', 'show-icon', 'size', 'state'].forEach((prop) => this._upgradeProperty(prop));
    this._input?.addEventListener('change', this._handleChange);
    this._syncInput();
    this._syncLabel();
    this._syncIcon();
  }

  disconnectedCallback() {
    this._input?.removeEventListener('change', this._handleChange);
  }

  attributeChangedCallback(name: string) {
    if (name === 'label') {
      this._syncLabel();
      return;
    }

    if (name === 'checked' || name === 'disabled') {
      this._syncInput();
    }

    if (name === 'checked' || name === 'show-icon') {
      this._syncIcon();
    }
  }

  private _syncInput() {
    if (!this._input) return;
    this._input.checked = this.hasAttribute('checked');
    this._input.disabled = this.hasAttribute('disabled');
    this._input.setAttribute('aria-checked', this.hasAttribute('checked') ? 'true' : 'false');
  }

  private _syncLabel() {
    if (!this._labelText) return;
    const hasSlottedText = this.textContent?.trim();
    if (!hasSlottedText) {
      this._labelText.textContent = this.getAttribute('label') ?? '';
    }
  }

  private _syncIcon() {
    if (!this._iconEl) return;
    this._iconEl.textContent = this.hasAttribute('checked') ? '✓' : '×';
  }

  private _handleChange() {
    if (!this._input) return;

    if (this._input.checked) {
      this.setAttribute('checked', '');
    } else {
      this.removeAttribute('checked');
    }

    this.dispatchEvent(
      new CustomEvent('change', {
        detail: { checked: this._input.checked },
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

if (!customElements.get('nds-switch')) {
  customElements.define('nds-switch', NdsSwitch);
}
