import '../icon';

const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-avatar-size: 40px;
      --nds-avatar-bg: var(--color-purple-500, #824ACE);
      --nds-avatar-color: var(--color-alphas-white-100, #FFFFFF);
      --nds-avatar-border: transparent;
      --nds-avatar-badge-bg: var(--color-red-500, #E01F22);
      --nds-avatar-badge-color: var(--color-alphas-white-100, #FFFFFF);
      --nds-avatar-font-size: 0.875rem;
      --nds-avatar-icon-size: md;

      display: inline-flex;
      position: relative;
      width: var(--nds-avatar-size);
      height: var(--nds-avatar-size);
      font-family: var(--font-family-base, system-ui, sans-serif);
      vertical-align: middle;
    }

    :host([size='xs']) {
      --nds-avatar-size: 24px;
      --nds-avatar-font-size: 0.625rem;
      --nds-avatar-icon-size: sm;
    }

    :host([size='sm']) {
      --nds-avatar-size: 32px;
      --nds-avatar-font-size: 0.75rem;
      --nds-avatar-icon-size: sm;
    }

    :host([size='md']) {
      --nds-avatar-size: 40px;
      --nds-avatar-font-size: 0.875rem;
      --nds-avatar-icon-size: md;
    }

    :host([size='lg']) {
      --nds-avatar-size: 52px;
      --nds-avatar-font-size: 1rem;
      --nds-avatar-icon-size: lg;
    }

    :host([size='xl']) {
      --nds-avatar-size: 72px;
      --nds-avatar-font-size: 1.5rem;
      --nds-avatar-icon-size: xl;
    }

    :host([variant='image']) {
      --nds-avatar-bg: var(--color-neutrals-200, #CACACA);
    }

    :host([variant='icon-profile']),
    :host([variant='icon-organization']) {
      --nds-avatar-bg: #273344;
      --nds-avatar-border: rgba(255, 255, 255, 0.08);
    }

    .avatar {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      overflow: hidden;
      border-radius: 999px;
      background: var(--nds-avatar-bg);
      color: var(--nds-avatar-color);
      border: 1px solid var(--nds-avatar-border);
      box-sizing: border-box;
      font-size: var(--nds-avatar-font-size);
      font-weight: var(--font-weight-semi-bold, 600);
      line-height: 1;
      user-select: none;
      text-transform: uppercase;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: none;
    }

    :host([variant='image']) img {
      display: block;
    }

    .text,
    .icon {
      display: none;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
    }

    :host([variant='initials']) .text,
    :host(:not([variant])) .text {
      display: inline-flex;
    }

    :host([variant='icon-profile']) .icon,
    :host([variant='icon-organization']) .icon {
      display: inline-flex;
    }

    .icon nds-icon {
      color: var(--nds-avatar-color);
    }

    .badge {
      position: absolute;
      top: -2px;
      right: -2px;
      min-width: 14px;
      height: 14px;
      padding: 0 3px;
      border-radius: 999px;
      background: var(--nds-avatar-badge-bg);
      color: var(--nds-avatar-badge-color);
      display: none;
      align-items: center;
      justify-content: center;
      font-size: 0.5625rem;
      font-weight: var(--font-weight-bold, 700);
      line-height: 1;
      box-shadow: 0 0 0 2px var(--color-neutrals-900, #0D0D0D);
      box-sizing: border-box;
    }

    :host([show-badge]) .badge {
      display: inline-flex;
    }

    :host([show-badge]:not([badge-content])) .badge {
      min-width: 8px;
      width: 8px;
      height: 8px;
      padding: 0;
      font-size: 0;
      line-height: 0;
    }

    :host([size='xs']) .badge,
    :host([size='sm']) .badge {
      min-width: 12px;
      height: 12px;
      font-size: 0.5rem;
    }

    :host([show-badge]:not([badge-content])[size='xs']) .badge,
    :host([show-badge]:not([badge-content])[size='sm']) .badge {
      min-width: 8px;
      width: 8px;
      height: 8px;
    }
  </style>
  <div class="avatar" part="avatar">
    <img part="image" />
    <span class="text" part="text"></span>
    <span class="icon" part="icon">
      <nds-icon variant="outlined" size="md" label="avatar icon">person</nds-icon>
    </span>
  </div>
  <span class="badge" part="badge"></span>
`;

export class NdsAvatar extends HTMLElement {
  static get observedAttributes() {
    return ['alt', 'badge-content', 'initials', 'size', 'src', 'show-badge', 'variant'];
  }

  private _imgEl: HTMLImageElement | null = null;
  private _textEl: HTMLSpanElement | null = null;
  private _badgeEl: HTMLSpanElement | null = null;
  private _iconEl: HTMLElement | null = null;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._imgEl = root.querySelector('img');
    this._textEl = root.querySelector('.text');
    this._badgeEl = root.querySelector('.badge');
    this._iconEl = root.querySelector('nds-icon');
  }

  connectedCallback() {
    ['alt', 'badgeContent', 'initials', 'size', 'src', 'showBadge', 'variant'].forEach((prop) => this._upgradeProperty(prop));
    if (!this.hasAttribute('variant')) this.setAttribute('variant', 'initials');
    if (!this.hasAttribute('size')) this.setAttribute('size', 'md');
    this._syncImage();
    this._syncInitials();
    this._syncBadge();
    this._syncIcon();
  }

  attributeChangedCallback(name: string) {
    if (name === 'src' || name === 'alt') this._syncImage();
    if (name === 'initials' || name === 'variant') this._syncInitials();
    if (name === 'badge-content' || name === 'show-badge') this._syncBadge();
    if (name === 'variant' || name === 'size') this._syncIcon();
  }

  private _syncImage() {
    if (!this._imgEl) return;
    this._imgEl.src = this.getAttribute('src') ?? '';
    this._imgEl.alt = this.getAttribute('alt') ?? '';
  }

  private _syncInitials() {
    if (!this._textEl) return;
    this._textEl.textContent = this.getAttribute('initials') ?? 'EJ';
  }

  private _syncBadge() {
    if (!this._badgeEl) return;
    this._badgeEl.textContent = this.getAttribute('badge-content') ?? '';
  }

  private _syncIcon() {
    if (!this._iconEl) return;
    const variant = this.getAttribute('variant') ?? 'initials';
    const iconName = variant === 'icon-organization' ? 'business' : 'person';
    this._iconEl.textContent = iconName;
    this._iconEl.setAttribute('label', iconName.replace('_', ' '));
    const size = this.getAttribute('size') ?? 'md';
    const iconSizeMap: Record<string, string> = {
      xs: 'sm',
      sm: 'sm',
      md: 'md',
      lg: 'lg',
      xl: 'xl'
    };
    this._iconEl.setAttribute('size', iconSizeMap[size] ?? 'md');
  }

  private _upgradeProperty(prop: string) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = (this as any)[prop];
      delete (this as any)[prop];
      (this as any)[prop] = value;
    }
  }
}

if (!customElements.get('nds-avatar')) {
  customElements.define('nds-avatar', NdsAvatar);
}
