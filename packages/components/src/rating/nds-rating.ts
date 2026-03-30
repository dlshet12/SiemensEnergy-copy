const STAR_PATH =
  'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z';

const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-rating-star-size: 22px;
      --nds-rating-gap: 6px;
      --nds-rating-star-active: var(--color-purple-500, #824ace);
      --nds-rating-star-inactive: rgba(130, 74, 206, 0.28);
      --nds-rating-value-color: var(--color-purple-500, #824ace);
      --nds-rating-count-color: var(--color-neutrals-600, #707070);
      --nds-rating-focus-ring: rgba(130, 74, 206, 0.24);

      display: inline-flex;
      font-family: var(--font-family-base, system-ui, sans-serif);
      color: var(--nds-rating-count-color);
    }

    :host([variant='compact']) {
      --nds-rating-star-size: 20px;
      --nds-rating-gap: 8px;
    }

    :host-context([data-theme='dark']) {
      // --nds-rating-count-color: var(--color-neutrals-200, #d4d4d8);
      --nds-rating-star-inactive: rgba(255, 255, 255, 0.22);
    }

    .rating {
      display: inline-flex;
      align-items: center;
      gap: var(--nds-rating-gap);
    }

    .rating.interactive {
      cursor: pointer;
    }

    .rating.interactive:focus-visible {
      outline: none;
      box-shadow: 0 0 0 3px var(--nds-rating-focus-ring);
      border-radius: 999px;
    }

    .stars {
      display: inline-flex;
      align-items: center;
      gap: 2px;
    }

    .star-button {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--nds-rating-star-size);
      height: var(--nds-rating-star-size);
      padding: 0;
      border: 0;
      background: transparent;
      color: var(--nds-rating-star-inactive);
      cursor: inherit;
    }

    .star-button:focus {
      outline: none;
    }

    .star-button svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    .star-outline {
      color: var(--nds-rating-star-inactive);
    }

    .star-fill {
      position: absolute;
      inset: 0;
      overflow: hidden;
      color: var(--nds-rating-star-active);
      pointer-events: none;
    }

    .summary {
      display: inline-flex;
      align-items: baseline;
      gap: 6px;
      font-size: 0.875rem;
      line-height: 1.4;
      white-space: nowrap;
    }

    .value {
      color: var(--nds-rating-value-color);
      font-weight: 600;
    }

    .count {
      color: var(--nds-rating-count-color);
      font-weight: 500;
    }

    :host([variant='compact']) .stars.default-only {
      display: none;
    }

    .compact-star {
      display: none;
      width: var(--nds-rating-star-size);
      height: var(--nds-rating-star-size);
      color: var(--nds-rating-star-active);
      flex: 0 0 auto;
    }

    :host([variant='compact']) .compact-star {
      display: inline-flex;
    }
  </style>
  <div class="rating" part="base">
    <div class="stars default-only" part="stars"></div>
    <span class="compact-star" part="compact-star" aria-hidden="true"></span>
    <div class="summary" part="summary">
      <span class="value" part="value"></span>
      <span class="count" part="count"></span>
    </div>
  </div>
`;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function parseBoolean(value: string | null, fallback: boolean) {
  if (value === null) return fallback;
  return value !== 'false';
}

function formatValue(value: number) {
  return value.toFixed(1);
}

export class NdsRating extends HTMLElement {
  static get observedAttributes() {
    return ['allow-half', 'count', 'max', 'read-only', 'show-count', 'value', 'variant'];
  }

  private _rootEl: HTMLDivElement | null = null;
  private _starsEl: HTMLDivElement | null = null;
  private _compactStarEl: HTMLSpanElement | null = null;
  private _valueEl: HTMLSpanElement | null = null;
  private _countEl: HTMLSpanElement | null = null;
  private _hoverValue: number | null = null;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._rootEl = root.querySelector('.rating');
    this._starsEl = root.querySelector('.stars');
    this._compactStarEl = root.querySelector('.compact-star');
    this._valueEl = root.querySelector('.value');
    this._countEl = root.querySelector('.count');
    this._handleKeyDown = this._handleKeyDown.bind(this);
    this._handleMouseLeave = this._handleMouseLeave.bind(this);
  }

  connectedCallback() {
    ['allow-half', 'count', 'max', 'read-only', 'show-count', 'value', 'variant'].forEach((prop) =>
      this._upgradeProperty(prop)
    );
    this._renderCompactStar();
    this._render();
    this._rootEl?.addEventListener('keydown', this._handleKeyDown);
    this._rootEl?.addEventListener('mouseleave', this._handleMouseLeave);
  }

  disconnectedCallback() {
    this._rootEl?.removeEventListener('keydown', this._handleKeyDown);
    this._rootEl?.removeEventListener('mouseleave', this._handleMouseLeave);
  }

  attributeChangedCallback() {
    this._hoverValue = null;
    this._render();
  }

  private _getMax() {
    const parsed = Number(this.getAttribute('max') ?? '5');
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 5;
  }

  private _getValue() {
    const max = this._getMax();
    const parsed = Number(this.getAttribute('value') ?? '0');
    const safeValue = Number.isFinite(parsed) ? parsed : 0;
    return clamp(safeValue, 0, max);
  }

  private _getCount() {
    const parsed = Number(this.getAttribute('count') ?? '0');
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  }

  private _isReadOnly() {
    return parseBoolean(this.getAttribute('read-only'), true);
  }

  private _allowHalf() {
    return parseBoolean(this.getAttribute('allow-half'), true);
  }

  private _showCount() {
    return parseBoolean(this.getAttribute('show-count'), true);
  }

  private _getVariant() {
    return (this.getAttribute('variant') ?? 'default').toLowerCase() === 'compact' ? 'compact' : 'default';
  }

  private _getDisplayValue() {
    return this._hoverValue ?? this._getValue();
  }

  private _render() {
    const max = this._getMax();
    const value = this._getValue();
    const displayValue = this._getDisplayValue();
    const count = this._getCount();
    const readOnly = this._isReadOnly();
    const variant = this._getVariant();

    if (this._rootEl) {
      this._rootEl.classList.toggle('interactive', !readOnly);
      this._rootEl.tabIndex = readOnly ? -1 : 0;
      this._rootEl.setAttribute('role', readOnly ? 'img' : 'slider');
      this._rootEl.setAttribute('aria-label', readOnly ? `Rating: ${formatValue(value)} out of ${max}` : 'Rating');

      if (readOnly) {
        this._rootEl.removeAttribute('aria-valuemin');
        this._rootEl.removeAttribute('aria-valuemax');
        this._rootEl.removeAttribute('aria-valuenow');
        this._rootEl.removeAttribute('aria-readonly');
        this._rootEl.removeAttribute('aria-valuetext');
      } else {
        this._rootEl.setAttribute('aria-valuemin', '0');
        this._rootEl.setAttribute('aria-valuemax', String(max));
        this._rootEl.setAttribute('aria-valuenow', String(displayValue));
        this._rootEl.setAttribute('aria-readonly', 'false');
        this._rootEl.setAttribute('aria-valuetext', `${formatValue(displayValue)} out of ${max}`);
      }
    }

    this._renderStars(max, displayValue, readOnly, variant);

    if (this._valueEl) {
      this._valueEl.textContent = formatValue(value);
    }

    if (this._countEl) {
      this._countEl.textContent = this._showCount() ? `(${count} ratings)` : '';
      this._countEl.style.display = this._showCount() ? 'inline' : 'none';
    }
  }

  private _renderStars(max: number, displayValue: number, readOnly: boolean, variant: 'default' | 'compact') {
    if (!this._starsEl) return;

    this._starsEl.replaceChildren();

    if (variant === 'compact') {
      return;
    }

    for (let index = 0; index < max; index += 1) {
      const starValue = index + 1;
      const fillPercent = clamp(displayValue - index, 0, 1) * 100;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'star-button';
      button.tabIndex = -1;
      button.disabled = readOnly;
      button.setAttribute('part', 'star');
      button.setAttribute('aria-hidden', readOnly ? 'true' : 'false');
      button.setAttribute('aria-label', `Rate ${starValue} star${starValue === 1 ? '' : 's'}`);
      button.innerHTML = `
        <span class="star-outline" aria-hidden="true">${this._createStarSvg()}</span>
        <span class="star-fill" aria-hidden="true" style="width: ${fillPercent}%">${this._createStarSvg()}</span>
      `;

      if (!readOnly) {
        button.addEventListener('mousemove', (event) => this._handlePointerMove(event, starValue));
        button.addEventListener('click', (event) => this._handleClick(event, starValue));
      }

      this._starsEl.appendChild(button);
    }
  }

  private _renderCompactStar() {
    if (!this._compactStarEl) return;
    this._compactStarEl.innerHTML = this._createStarSvg();
  }

  private _createStarSvg() {
    return `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="${STAR_PATH}" fill="currentColor"></path>
      </svg>
    `;
  }

  private _handlePointerMove(event: MouseEvent, starValue: number) {
    const target = event.currentTarget;
    if (!(target instanceof HTMLElement)) return;

    const rect = target.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const isHalf = this._allowHalf() && offsetX < rect.width / 2;
    this._hoverValue = starValue - (isHalf ? 0.5 : 0);
    this._render();
  }

  private _handleClick(event: MouseEvent, starValue: number) {
    const target = event.currentTarget;
    if (!(target instanceof HTMLElement)) return;

    const rect = target.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const isHalf = this._allowHalf() && offsetX < rect.width / 2;
    const nextValue = starValue - (isHalf ? 0.5 : 0);
    this._setValue(nextValue, true);
  }

  private _handleMouseLeave() {
    if (this._hoverValue === null) return;
    this._hoverValue = null;
    this._render();
  }

  private _handleKeyDown(event: KeyboardEvent) {
    if (this._isReadOnly()) return;

    const step = this._allowHalf() ? 0.5 : 1;
    const currentValue = this._getValue();
    const max = this._getMax();
    let nextValue = currentValue;

    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      nextValue = clamp(currentValue + step, 0, max);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      nextValue = clamp(currentValue - step, 0, max);
    } else if (event.key === 'Home') {
      nextValue = 0;
    } else if (event.key === 'End') {
      nextValue = max;
    } else {
      return;
    }

    event.preventDefault();
    this._setValue(nextValue, true);
  }

  private _setValue(value: number, emitEvents: boolean) {
    const normalized = this._allowHalf() ? Math.round(value * 2) / 2 : Math.round(value);
    const nextValue = clamp(normalized, 0, this._getMax());
    this._hoverValue = null;
    this.setAttribute('value', String(nextValue));

    if (!emitEvents) return;

    const detail = { value: nextValue };
    this.dispatchEvent(new CustomEvent('input', { detail, bubbles: true, composed: true }));
    this.dispatchEvent(new CustomEvent('change', { detail, bubbles: true, composed: true }));
  }

  private _upgradeProperty(prop: string) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = (this as any)[prop];
      delete (this as any)[prop];
      (this as any)[prop] = value;
    }
  }
}

if (!customElements.get('nds-rating')) {
  customElements.define('nds-rating', NdsRating);
}
