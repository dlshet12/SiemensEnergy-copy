const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-tooltip-bg: #2b2b2b;
      --nds-tooltip-color: var(--color-neutrals-0, #ffffff);
      --nds-tooltip-shadow: 0 10px 28px rgba(0, 0, 0, 0.24);
      --nds-tooltip-offset: 12px;

      position: relative;
      display: inline-flex;
      width: max-content;
      font-family: var(--font-family-base, system-ui, sans-serif);
    }

    .trigger {
      display: inline-flex;
      width: max-content;
    }

    .tooltip {
      position: absolute;
      z-index: 10;
      min-width: max-content;
      max-width: 260px;
      padding: 8px 10px;
      border-radius: 6px;
      background: var(--nds-tooltip-bg);
      color: var(--nds-tooltip-color);
      box-shadow: var(--nds-tooltip-shadow);
      font-size: 0.8125rem;
      line-height: 1.35;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition:
        opacity 140ms ease-out,
        transform 140ms ease-out,
        visibility 140ms step-end;
    }

    .tooltip::after {
      content: '';
      position: absolute;
      width: 10px;
      height: 10px;
      background: var(--nds-tooltip-bg);
      transform: rotate(45deg);
    }

    :host([open]) .tooltip {
      opacity: 1;
      visibility: visible;
      transition:
        opacity 140ms ease-out,
        transform 140ms ease-out,
        visibility 0ms;
    }

    :host([position='top']) .tooltip {
      left: 50%;
      bottom: calc(100% + var(--nds-tooltip-offset));
      transform: translate(-50%, 4px);
    }

    :host([position='top']) .tooltip::after {
      left: 50%;
      top: calc(100% - 5px);
      transform: translateX(-50%) rotate(45deg);
    }

    :host([position='bottom']) .tooltip {
      left: 50%;
      top: calc(100% + var(--nds-tooltip-offset));
      transform: translate(-50%, -4px);
    }

    :host([position='bottom']) .tooltip::after {
      left: 50%;
      bottom: calc(100% - 5px);
      transform: translateX(-50%) rotate(45deg);
    }

    :host([position='left']) .tooltip {
      right: calc(100% + var(--nds-tooltip-offset));
      top: 50%;
      transform: translate(4px, -50%);
    }

    :host([position='left']) .tooltip::after {
      left: calc(100% - 5px);
      top: 50%;
      transform: translateY(-50%) rotate(45deg);
    }

    :host([position='right']) .tooltip,
    :host(:not([position])) .tooltip {
      left: calc(100% + var(--nds-tooltip-offset));
      top: 50%;
      transform: translate(-4px, -50%);
    }

    :host([position='right']) .tooltip::after,
    :host(:not([position])) .tooltip::after {
      right: calc(100% - 5px);
      top: 50%;
      transform: translateY(-50%) rotate(45deg);
    }

    :host([open][position='top']) .tooltip {
      transform: translate(-50%, 0);
    }

    :host([open][position='bottom']) .tooltip {
      transform: translate(-50%, 0);
    }

    :host([open][position='left']) .tooltip {
      transform: translate(0, -50%);
    }

    :host([open][position='right']) .tooltip,
    :host([open]:not([position])) .tooltip {
      transform: translate(0, -50%);
    }
  </style>
  <span class="trigger" part="trigger">
    <slot></slot>
  </span>
  <div class="tooltip" part="tooltip" role="tooltip"></div>
`;

let tooltipId = 0;

export class NdsTooltip extends HTMLElement {
  static get observedAttributes() {
    return ['close-delay', 'label', 'open', 'open-delay', 'position'];
  }

  private _slotEl: HTMLSlotElement | null = null;
  private _tooltipEl: HTMLDivElement | null = null;
  private _openTimer: number | null = null;
  private _closeTimer: number | null = null;
  private _describedElements: HTMLElement[] = [];

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._slotEl = root.querySelector('slot');
    this._tooltipEl = root.querySelector('.tooltip');
    this._handlePointerEnter = this._handlePointerEnter.bind(this);
    this._handlePointerLeave = this._handlePointerLeave.bind(this);
    this._handleFocusIn = this._handleFocusIn.bind(this);
    this._handleFocusOut = this._handleFocusOut.bind(this);
    this._handleSlotChange = this._handleSlotChange.bind(this);
  }

  connectedCallback() {
    ['closeDelay', 'label', 'openDelay', 'position'].forEach((prop) => this._upgradeProperty(prop));
    if (!this.hasAttribute('position')) {
      this.setAttribute('position', 'right');
    }

    this.addEventListener('mouseenter', this._handlePointerEnter);
    this.addEventListener('mouseleave', this._handlePointerLeave);
    this.addEventListener('focusin', this._handleFocusIn);
    this.addEventListener('focusout', this._handleFocusOut);
    this._slotEl?.addEventListener('slotchange', this._handleSlotChange);
    this._syncLabel();
    this._syncTriggerA11y();
  }

  disconnectedCallback() {
    this._clearTimers();
    this.removeEventListener('mouseenter', this._handlePointerEnter);
    this.removeEventListener('mouseleave', this._handlePointerLeave);
    this.removeEventListener('focusin', this._handleFocusIn);
    this.removeEventListener('focusout', this._handleFocusOut);
    this._slotEl?.removeEventListener('slotchange', this._handleSlotChange);
  }

  attributeChangedCallback(name: string) {
    if (name === 'label' || name === 'open') {
      this._syncLabel();
    }
    if (name === 'label') {
      this._syncTriggerA11y();
    }
  }

  private _handleSlotChange() {
    this._syncTriggerA11y();
  }

  private _handlePointerEnter() {
    this._scheduleOpen();
  }

  private _handlePointerLeave() {
    this._scheduleClose();
  }

  private _handleFocusIn() {
    this._scheduleOpen();
  }

  private _handleFocusOut(event: FocusEvent) {
    const nextTarget = event.relatedTarget;
    if (nextTarget instanceof Node && this.contains(nextTarget)) return;
    this._scheduleClose();
  }

  private _getOpenDelay() {
    const parsed = Number(this.getAttribute('open-delay') ?? '0');
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  }

  private _getCloseDelay() {
    const parsed = Number(this.getAttribute('close-delay') ?? '0');
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  }

  private _scheduleOpen() {
    this._clearCloseTimer();
    if (this.hasAttribute('open')) return;

    this._openTimer = window.setTimeout(() => {
      this.setAttribute('open', '');
      this._openTimer = null;
    }, this._getOpenDelay());
  }

  private _scheduleClose() {
    this._clearOpenTimer();
    this._closeTimer = window.setTimeout(() => {
      this.removeAttribute('open');
      this._closeTimer = null;
    }, this._getCloseDelay());
  }

  private _clearOpenTimer() {
    if (this._openTimer !== null) {
      window.clearTimeout(this._openTimer);
      this._openTimer = null;
    }
  }

  private _clearCloseTimer() {
    if (this._closeTimer !== null) {
      window.clearTimeout(this._closeTimer);
      this._closeTimer = null;
    }
  }

  private _clearTimers() {
    this._clearOpenTimer();
    this._clearCloseTimer();
  }

  private _syncLabel() {
    if (!this._tooltipEl) return;
    const label = this.getAttribute('label') ?? '';
    this._tooltipEl.textContent = label;
    if (!this._tooltipEl.id) {
      tooltipId += 1;
      this._tooltipEl.id = `nds-tooltip-${tooltipId}`;
    }
  }

  private _syncTriggerA11y() {
    const describedBy = this._tooltipEl?.id;
    if (!describedBy) return;

    this._describedElements.forEach((element) => {
      if (element.getAttribute('aria-describedby') === describedBy) {
        element.removeAttribute('aria-describedby');
      }
    });

    this._describedElements = (this._slotEl?.assignedElements({ flatten: true }) ?? []).filter(
      (node): node is HTMLElement => node instanceof HTMLElement
    );

    if (!this.getAttribute('label')) return;

    this._describedElements.forEach((element) => {
      element.setAttribute('aria-describedby', describedBy);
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

if (!customElements.get('nds-tooltip')) {
  customElements.define('nds-tooltip', NdsTooltip);
}
