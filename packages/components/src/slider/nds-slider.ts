const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-slider-track-height: 4px;
      --nds-slider-track-bg: rgba(255, 255, 255, 0.14);
      --nds-slider-fill: var(--color-purple-500, #824ace);
      --nds-slider-thumb-size: 20px;
      --nds-slider-thumb-bg: var(--color-purple-500, #824ace);
      --nds-slider-thumb-border: var(--color-neutrals-0, #ffffff);
      --nds-slider-label: var(--color-neutrals-950, #050505);
      --nds-slider-muted: var(--color-neutrals-600, #707070);
      --nds-slider-bubble-bg: #2b2b2b;
      --nds-slider-bubble-text: var(--color-neutrals-0, #ffffff);
      --nds-slider-focus: rgba(130, 74, 206, 0.28);

      display: block;
      font-family: var(--font-family-base, system-ui, sans-serif);
      color: var(--nds-slider-label);
    }

    :host-context([data-theme='dark']) {
      --nds-slider-label: var(--color-neutrals-0, #ffffff);
      --nds-slider-muted: var(--color-neutrals-200, #d4d4d8);
      --nds-slider-track-bg: rgba(255, 255, 255, 0.14);
    }

    :host([disabled]) {
      --nds-slider-fill: rgba(130, 74, 206, 0.42);
      --nds-slider-thumb-bg: rgba(130, 74, 206, 0.42);
      --nds-slider-thumb-border: rgba(255, 255, 255, 0.4);
      --nds-slider-label: var(--color-neutrals-500, #707070);
      --nds-slider-muted: var(--color-neutrals-500, #707070);
    }

    .slider {
      display: grid;
      gap: 10px;
    }

    .percentages {
      display: none;
      grid-template-columns: 1fr auto;
      align-items: center;
      color: var(--nds-slider-muted);
      font-size: 0.875rem;
      line-height: 1.4;
    }

    .percentages.visible {
      display: grid;
    }

    .content {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      align-items: center;
      gap: 18px;
    }

    .content.with-text-label {
      grid-template-columns: minmax(0, 1fr) auto;
    }

    .track-area {
      position: relative;
      min-height: 40px;
      touch-action: none;
    }

    .track-area.with-value-box {
      min-height: 68px;
    }

    .track {
      position: absolute;
      left: 0;
      right: 0;
      top: 50%;
      height: var(--nds-slider-track-height);
      transform: translateY(-50%);
      border-radius: 999px;
      background: var(--nds-slider-track-bg);
    }

    .fill {
      position: absolute;
      top: 0;
      height: 100%;
      border-radius: 999px;
      background: var(--nds-slider-fill);
    }

    .thumb {
      position: absolute;
      top: 50%;
      width: var(--nds-slider-thumb-size);
      height: var(--nds-slider-thumb-size);
      padding: 0;
      border: 3px solid var(--nds-slider-thumb-border);
      border-radius: 999px;
      background: var(--nds-slider-thumb-bg);
      transform: translate(-50%, -50%);
      box-sizing: border-box;
      cursor: pointer;
    }

    .thumb:focus-visible {
      outline: none;
      box-shadow: 0 0 0 4px var(--nds-slider-focus);
    }

    .thumb:disabled {
      cursor: not-allowed;
    }

    .value-box {
      position: absolute;
      left: 50%;
      bottom: calc(100% + 12px);
      transform: translateX(-50%);
      min-width: 34px;
      padding: 4px 8px;
      border-radius: 4px;
      background: var(--nds-slider-bubble-bg);
      color: var(--nds-slider-bubble-text);
      font-size: 0.875rem;
      line-height: 1.2;
      text-align: center;
      white-space: nowrap;
    }

    .value-box::after {
      content: '';
      position: absolute;
      left: 50%;
      top: 100%;
      width: 0;
      height: 0;
      transform: translateX(-50%);
      border-left: 6px solid transparent;
      border-right: 6px solid transparent;
      border-top: 6px solid var(--nds-slider-bubble-bg);
    }

    .text-label {
      display: none;
      color: var(--nds-slider-label);
      font-size: 0.875rem;
      line-height: 1.4;
      white-space: nowrap;
    }

    .text-label.visible {
      display: inline-flex;
    }
  </style>
  <div class="slider" part="base">
    <div class="percentages" part="percentages">
      <span>0%</span>
      <span>100%</span>
    </div>
    <div class="content" part="content">
      <div class="track-area" part="track-area">
        <div class="track" part="track">
          <div class="fill" part="fill"></div>
        </div>
      </div>
      <span class="text-label" part="text-label"></span>
    </div>
  </div>
`;

function parseBoolean(value: string | null, fallback = false) {
  if (value === null) return fallback;
  return value !== 'false';
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function formatValue(value: number) {
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(2).replace(/\.?0+$/, '');
}

export class NdsSlider extends HTMLElement {
  static get observedAttributes() {
    return [
      'default-value',
      'disabled',
      'max',
      'min',
      'range',
      'show-percentage-labels',
      'show-text-label',
      'show-value-box',
      'step',
      'text-label',
      'value'
    ];
  }

  private _percentagesEl: HTMLDivElement | null = null;
  private _contentEl: HTMLDivElement | null = null;
  private _trackAreaEl: HTMLDivElement | null = null;
  private _fillEl: HTMLDivElement | null = null;
  private _textLabelEl: HTMLSpanElement | null = null;
  private _currentValues: number[] = [50];
  private _activeIndex = 0;
  private _boundMove: (event: PointerEvent) => void;
  private _boundUp: () => void;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._percentagesEl = root.querySelector('.percentages');
    this._contentEl = root.querySelector('.content');
    this._trackAreaEl = root.querySelector('.track-area');
    this._fillEl = root.querySelector('.fill');
    this._textLabelEl = root.querySelector('.text-label');
    this._boundMove = this._handlePointerMove.bind(this);
    this._boundUp = this._handlePointerUp.bind(this);
  }

  connectedCallback() {
    [
      'default-value',
      'disabled',
      'max',
      'min',
      'range',
      'show-percentage-labels',
      'show-text-label',
      'show-value-box',
      'step',
      'text-label',
      'value'
    ].forEach((prop) => this._upgradeProperty(prop));
    this._syncInitialValues();
    this._render();
  }

  disconnectedCallback() {
    this._removePointerListeners();
  }

  attributeChangedCallback(name: string) {
    if (name === 'value') {
      this._currentValues = this._parseValues(this.getAttribute('value'));
    } else if (name === 'default-value' && !this.hasAttribute('value')) {
      this._currentValues = this._parseValues(this.getAttribute('default-value'));
    } else if (name === 'range') {
      this._currentValues = this._normalizeValues(this._currentValues);
    }

    this._render();
  }

  private _syncInitialValues() {
    this._currentValues = this.hasAttribute('value')
      ? this._parseValues(this.getAttribute('value'))
      : this._parseValues(this.getAttribute('default-value'));
  }

  private _getMin() {
    const parsed = Number(this.getAttribute('min') ?? '0');
    return Number.isFinite(parsed) ? parsed : 0;
  }

  private _getMax() {
    const parsed = Number(this.getAttribute('max') ?? '100');
    const min = this._getMin();
    return Number.isFinite(parsed) && parsed > min ? parsed : Math.max(min + 1, 100);
  }

  private _getStep() {
    const parsed = Number(this.getAttribute('step') ?? '1');
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
  }

  private _isRange() {
    return parseBoolean(this.getAttribute('range'), false);
  }

  private _isDisabled() {
    return this.hasAttribute('disabled') || parseBoolean(this.getAttribute('disabled'), false);
  }

  private _showPercentageLabels() {
    return parseBoolean(this.getAttribute('show-percentage-labels'), false);
  }

  private _showValueBox() {
    return parseBoolean(this.getAttribute('show-value-box'), false);
  }

  private _showTextLabel() {
    return parseBoolean(this.getAttribute('show-text-label'), false);
  }

  private _parseValues(raw: string | null) {
    const min = this._getMin();
    const max = this._getMax();
    const range = this._isRange();

    if (!raw) {
      return range ? [min + (max - min) * 0.25, min + (max - min) * 0.75].map((v) => this._snap(v)) : [this._snap((min + max) / 2)];
    }

    let values: number[] = [];

    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        values = parsed.map((item) => Number(item));
      } else if (typeof parsed === 'number') {
        values = [parsed];
      }
    } catch {
      values = raw
        .split(',')
        .map((item) => Number(item.trim()))
        .filter((item) => Number.isFinite(item));
    }

    return this._normalizeValues(values);
  }

  private _normalizeValues(values: number[]) {
    const min = this._getMin();
    const max = this._getMax();
    const fallbackSingle = this._snap((min + max) / 2);
    const fallbackRange = [this._snap(min + (max - min) * 0.25), this._snap(min + (max - min) * 0.75)];
    const safeValues = values.filter((value) => Number.isFinite(value)).map((value) => this._snap(value));

    if (this._isRange()) {
      const [firstRaw, secondRaw] = safeValues.length >= 2 ? safeValues.slice(0, 2) : fallbackRange;
      const first = clamp(firstRaw, min, max);
      const second = clamp(secondRaw, min, max);
      return first <= second ? [first, second] : [second, first];
    }

    const first = safeValues[0] ?? fallbackSingle;
    return [clamp(first, min, max)];
  }

  private _snap(value: number) {
    const min = this._getMin();
    const max = this._getMax();
    const step = this._getStep();
    const snapped = min + Math.round((value - min) / step) * step;
    return clamp(Number(snapped.toFixed(4)), min, max);
  }

  private _toPercent(value: number) {
    const min = this._getMin();
    const max = this._getMax();
    return ((value - min) / (max - min)) * 100;
  }

  private _render() {
    if (!this._trackAreaEl || !this._fillEl || !this._percentagesEl || !this._contentEl || !this._textLabelEl) return;

    const values = this._normalizeValues(this._currentValues);
    this._currentValues = values;

    const isRange = this._isRange();
    const showValueBox = this._showValueBox();
    const showTextLabel = this._showTextLabel();
    const disabled = this._isDisabled();
    const firstPercent = this._toPercent(values[0]);
    const secondPercent = this._toPercent(isRange ? values[1] : values[0]);

    this._percentagesEl.classList.toggle('visible', this._showPercentageLabels());
    this._contentEl.classList.toggle('with-text-label', showTextLabel);
    this._trackAreaEl.classList.toggle('with-value-box', showValueBox);
    this._textLabelEl.classList.toggle('visible', showTextLabel);
    this._textLabelEl.textContent = this.getAttribute('text-label') ?? 'Text';

    const left = isRange ? firstPercent : 0;
    const width = isRange ? secondPercent - firstPercent : firstPercent;
    this._fillEl.style.left = `${left}%`;
    this._fillEl.style.width = `${width}%`;

    const thumbsMarkup = values
      .map((value, index) => {
        const percent = this._toPercent(value);
        const bubble = showValueBox ? `<span class="value-box" part="value-box">${formatValue(value)}</span>` : '';
        return `
          <button
            type="button"
            class="thumb"
            part="thumb"
            data-index="${index}"
            style="left: ${percent}%; z-index: ${this._activeIndex === index ? 3 : 2};"
            aria-label="${isRange ? `Slider handle ${index + 1}` : 'Slider'}"
            aria-valuemin="${this._getMin()}"
            aria-valuemax="${this._getMax()}"
            aria-valuenow="${value}"
            aria-disabled="${disabled}"
            role="slider"
            ${disabled ? 'disabled' : ''}
          >${bubble}</button>
        `;
      })
      .join('');

    this._trackAreaEl.querySelectorAll('.thumb').forEach((thumb) => thumb.remove());
    this._trackAreaEl.insertAdjacentHTML('beforeend', thumbsMarkup);

    this._trackAreaEl.querySelectorAll<HTMLButtonElement>('.thumb').forEach((thumb) => {
      thumb.addEventListener('pointerdown', (event) => this._handlePointerDown(event));
      thumb.addEventListener('keydown', (event) => this._handleKeyDown(event));
    });

    if (!disabled) {
      this._trackAreaEl.onclick = (event) => this._handleTrackClick(event);
    } else {
      this._trackAreaEl.onclick = null;
    }
  }

  private _handlePointerDown(event: PointerEvent) {
    if (this._isDisabled()) return;

    event.preventDefault();
    const target = event.currentTarget;
    if (!(target instanceof HTMLElement)) return;

    this._activeIndex = Number(target.dataset.index ?? '0');
    window.addEventListener('pointermove', this._boundMove);
    window.addEventListener('pointerup', this._boundUp, { once: true });
  }

  private _handlePointerMove(event: PointerEvent) {
    if (!this._trackAreaEl) return;

    const rect = this._trackAreaEl.getBoundingClientRect();
    const percent = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    const value = this._getMin() + percent * (this._getMax() - this._getMin());
    this._updateValueAtIndex(this._activeIndex, value, true);
  }

  private _handlePointerUp() {
    this._removePointerListeners();
    this.dispatchEvent(new CustomEvent('change', { detail: { value: [...this._currentValues] }, bubbles: true, composed: true }));
  }

  private _removePointerListeners() {
    window.removeEventListener('pointermove', this._boundMove);
    window.removeEventListener('pointerup', this._boundUp);
  }

  private _handleTrackClick(event: MouseEvent) {
    const target = event.target;
    if (target instanceof HTMLElement && target.classList.contains('thumb')) return;
    if (!this._trackAreaEl) return;

    const rect = this._trackAreaEl.getBoundingClientRect();
    const percent = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    const value = this._getMin() + percent * (this._getMax() - this._getMin());
    const nearestIndex = this._getNearestIndex(value);
    this._activeIndex = nearestIndex;
    this._updateValueAtIndex(nearestIndex, value, true);
    this.dispatchEvent(new CustomEvent('change', { detail: { value: [...this._currentValues] }, bubbles: true, composed: true }));
  }

  private _handleKeyDown(event: KeyboardEvent) {
    if (this._isDisabled()) return;

    const target = event.currentTarget;
    if (!(target instanceof HTMLElement)) return;

    const index = Number(target.dataset.index ?? '0');
    const current = this._currentValues[index] ?? this._getMin();
    const step = this._getStep();
    let next = current;

    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      next = current + step;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      next = current - step;
    } else if (event.key === 'Home') {
      next = this._getMin();
    } else if (event.key === 'End') {
      next = this._getMax();
    } else {
      return;
    }

    event.preventDefault();
    this._activeIndex = index;
    this._updateValueAtIndex(index, next, true);
    this.dispatchEvent(new CustomEvent('change', { detail: { value: [...this._currentValues] }, bubbles: true, composed: true }));
  }

  private _getNearestIndex(value: number) {
    if (!this._isRange()) return 0;
    const distances = this._currentValues.map((item) => Math.abs(item - value));
    return distances[0] <= distances[1] ? 0 : 1;
  }

  private _updateValueAtIndex(index: number, rawValue: number, emitInput: boolean) {
    const nextValues = [...this._currentValues];
    nextValues[index] = this._snap(rawValue);

    if (this._isRange()) {
      if (index === 0 && nextValues[0] > nextValues[1]) nextValues[0] = nextValues[1];
      if (index === 1 && nextValues[1] < nextValues[0]) nextValues[1] = nextValues[0];
    }

    this._currentValues = this._normalizeValues(nextValues);

    if (this.hasAttribute('value')) {
      this.setAttribute('value', JSON.stringify(this._currentValues));
    } else {
      this._render();
    }

    if (emitInput) {
      this.dispatchEvent(new CustomEvent('input', { detail: { value: [...this._currentValues] }, bubbles: true, composed: true }));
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

if (!customElements.get('nds-slider')) {
  customElements.define('nds-slider', NdsSlider);
}
