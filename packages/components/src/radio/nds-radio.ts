const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-radio-border: var(--color-neutrals-400, #707070);
      --nds-radio-dot: transparent;
      --nds-radio-label: var(--color-neutrals-950, #050505);
      --nds-radio-bg: transparent;
      --nds-radio-size: 16px;

      display: inline-flex;
      font-family: var(--font-family-base, system-ui, sans-serif);
      color: var(--nds-radio-label);
    }

    :host([theme='dark']) {
      --nds-radio-border: var(--color-neutrals-200, #CACACA);
      --nds-radio-label: var(--color-alphas-white-100, #FFFFFF);
    }

    :host([theme='light']) {
      --nds-radio-border: var(--color-neutrals-500, #525252);
      --nds-radio-label: var(--color-neutrals-950, #050505);
    }

    :host([state='hover']) {
      --nds-radio-border: var(--color-purple-500, #824ACE);
    }

    :host([state='active']) {
      --nds-radio-border: var(--color-purple-500, #824ACE);
      --nds-radio-bg: rgba(130, 74, 206, 0.16);
    }

    :host([checked]) {
      --nds-radio-border: var(--color-purple-500, #824ACE);
      --nds-radio-dot: var(--color-purple-500, #824ACE);
    }

    :host([state='error']) {
      --nds-radio-border: var(--color-red-500, #E01F22);
      --nds-radio-dot: var(--color-red-500, #E01F22);
      --nds-radio-label: var(--color-red-500, #E01F22);
    }

    :host([disabled]) {
      --nds-radio-border: var(--color-neutrals-300, #A3A3A3);
      --nds-radio-dot: var(--color-neutrals-300, #A3A3A3);
      --nds-radio-label: var(--color-neutrals-400, #707070);
      cursor: not-allowed;
    }

    :host([state='focus']) .indicator,
    input:focus-visible + .indicator {
      box-shadow: 0 0 0 3px rgba(130, 74, 206, 0.24);
    }

    :host([state='active']) .indicator {
      transform: scale(0.96);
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

    .indicator {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--nds-radio-size);
      height: var(--nds-radio-size);
      box-sizing: border-box;
      border-radius: 999px;
      border: 1.5px solid var(--nds-radio-border);
      background: var(--nds-radio-bg);
      transition:
        border-color 150ms ease-out,
        background 150ms ease-out,
        box-shadow 150ms ease-out,
        transform 120ms ease-out,
        opacity 150ms ease-out;
      flex: 0 0 auto;
    }

    .indicator::after {
      content: '';
      width: 8px;
      height: 8px;
      border-radius: 999px;
      background: var(--nds-radio-dot);
      opacity: 0;
      transition: opacity 120ms ease-out, background 150ms ease-out;
    }

    :host([checked]) .indicator::after {
      opacity: 1;
    }

    .label-text {
      color: var(--nds-radio-label);
    }
  </style>
  <label part="label">
    <input part="input" type="radio" />
    <span class="indicator" part="indicator" aria-hidden="true"></span>
    <span class="label-text" part="text"><slot></slot></span>
  </label>
`;

export class NdsRadio extends HTMLElement {
  static get observedAttributes() {
    return ['checked', 'disabled', 'label', 'name', 'state', 'theme', 'value'];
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
  }

  connectedCallback() {
    ['checked', 'disabled', 'label', 'name', 'state', 'theme', 'value'].forEach((prop) => this._upgradeProperty(prop));
    this._input?.addEventListener('change', this._handleChange);
    if (!this.hasAttribute('theme')) this.setAttribute('theme', 'light');
    this._syncInput();
    this._syncLabel();
  }

  disconnectedCallback() {
    this._input?.removeEventListener('change', this._handleChange);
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

    this._input.checked = this.hasAttribute('checked');
    this._input.disabled = this.hasAttribute('disabled');
    this._input.name = this.getAttribute('name') ?? '';
    this._input.value = this.getAttribute('value') ?? '';
  }

  private _syncLabel() {
    if (!this._labelText) return;

    const hasSlottedText = this.textContent?.trim();
    if (!hasSlottedText) {
      this._labelText.textContent = this.getAttribute('label') ?? 'Label';
    }
  }

  private _handleChange() {
    if (!this._input) return;
    if (this._input.checked) {
      this.setAttribute('checked', '');
      this._clearSiblingRadios();
    } else {
      this.removeAttribute('checked');
    }
  }

  private _clearSiblingRadios() {
    const name = this.getAttribute('name');
    if (!name) return;

    const rootNode = this.getRootNode();
    const shadowHostParent = rootNode instanceof ShadowRoot ? rootNode.host.parentElement : null;
    const scope = this.parentElement ?? shadowHostParent ?? document;
    if (!scope) return;

    const radios = Array.from(scope.querySelectorAll('nds-radio')) as NdsRadio[];
    radios.forEach((radio) => {
      if (radio !== this && radio.getAttribute('name') === name) {
        radio.removeAttribute('checked');
      }
    });
  }

  private _upgradeProperty(prop: string) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = (this as any)[prop];
      delete (this as any)[prop];
      (this as any)[prop] = value;
    }
  }
}

if (!customElements.get('nds-radio')) {
  customElements.define('nds-radio', NdsRadio);
}
