import '../icon';

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type RenderItem =
  | { kind: 'item'; item: BreadcrumbItem; isCurrent: boolean }
  | { kind: 'ellipsis' };

const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-breadcrumb-color: #111827;
      --nds-breadcrumb-muted: #111827;
      --nds-breadcrumb-gap: 8px;

      display: inline-flex;
      font-family: var(--font-family-base, system-ui, sans-serif);
    }

    :host-context([data-theme='light']) {
      // --nds-breadcrumb-color: #111827;
      // --nds-breadcrumb-muted: rgba(17, 24, 39, 0.68);
    }

    nav {
      display: inline-flex;
      align-items: center;
      flex-wrap: nowrap;
      gap: var(--nds-breadcrumb-gap);
      min-width: 0;
      color: var(--nds-breadcrumb-color);
      font-size: 0.9375rem;
      line-height: 1.4;
    }

    :host([multiline]) nav {
      flex-wrap: wrap;
      row-gap: 10px;
    }

    .crumb {
      display: inline-flex;
      align-items: center;
      gap: var(--nds-breadcrumb-gap);
      min-width: 0;
    }

    .item,
    .ellipsis {
      color: var(--nds-breadcrumb-color);
      white-space: nowrap;
    }

    a.item {
      text-decoration: none;
      color: var(--nds-breadcrumb-color);
    }

    a.item:link,
    a.item:visited,
    a.item:active {
      color: var(--nds-breadcrumb-color);
    }

    a.item:hover {
      color: #c084fc;
    }

    .current {
      color: var(--nds-breadcrumb-color);
    }

    .separator {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--nds-breadcrumb-muted);
      flex: 0 0 auto;
    }

    .separator nds-icon {
      color: currentColor;
    }
  </style>
  <nav part="nav" aria-label="Breadcrumb"></nav>
`;

export class NdsBreadcrumbs extends HTMLElement {
  static get observedAttributes() {
    return ['items', 'max-visible-items', 'multiline'];
  }

  private _navEl: HTMLElement | null = null;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._navEl = root.querySelector('nav');
  }

  connectedCallback() {
    ['items', 'maxVisibleItems', 'multiline'].forEach((prop) => this._upgradeProperty(prop));
    this._render();
  }

  attributeChangedCallback() {
    this._render();
  }

  private _render() {
    if (!this._navEl) return;
    const navEl = this._navEl;

    navEl.replaceChildren();
    const items = this._parseItems();
    const rendered = this._getVisibleItems(items);

    rendered.forEach((entry, index) => {
      const crumb = document.createElement('span');
      crumb.className = 'crumb';

      if (entry.kind === 'ellipsis') {
        const ellipsis = document.createElement('span');
        ellipsis.className = 'ellipsis';
        ellipsis.textContent = '...';
        crumb.appendChild(ellipsis);
      } else {
        const isLast = entry.isCurrent;
        const node = entry.item.href && !isLast ? document.createElement('a') : document.createElement('span');
        node.className = `item${isLast ? ' current' : ''}`;
        node.textContent = entry.item.label;
        if (node instanceof HTMLAnchorElement && entry.item.href) {
          node.href = entry.item.href;
        }
        crumb.appendChild(node);
      }

      if (index < rendered.length - 1) {
        const separator = document.createElement('span');
        separator.className = 'separator';
        const icon = document.createElement('nds-icon');
        icon.setAttribute('variant', 'outlined');
        icon.setAttribute('size', 'sm');
        icon.setAttribute('label', 'breadcrumb separator');
        icon.textContent = 'chevron_right';
        separator.appendChild(icon);
        crumb.appendChild(separator);
      }

      navEl.appendChild(crumb);
    });
  }

  private _parseItems(): BreadcrumbItem[] {
    const raw = this.getAttribute('items');
    if (!raw) {
      return [
        { label: 'Item 1', href: '#' },
        { label: 'Item 2', href: '#' },
        { label: 'Item 3', href: '#' },
        { label: 'Item 4' }
      ];
    }

    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const items: Array<BreadcrumbItem | null> = parsed
        .map((item) => {
          if (!item || typeof item.label !== 'string') return null;
          return {
            label: String(item.label),
            href: typeof item.href === 'string' ? item.href : undefined
          };
        });
      return items.filter((item): item is BreadcrumbItem => item !== null);
    } catch {
      return [];
    }
  }

  private _getVisibleItems(items: BreadcrumbItem[]): RenderItem[] {
    if (items.length <= 1) {
      return items.map((item) => ({ kind: 'item', item, isCurrent: true }));
    }

    const maxVisibleItems = Number(this.getAttribute('max-visible-items'));
    const validMax = Number.isFinite(maxVisibleItems) ? Math.max(3, Math.floor(maxVisibleItems)) : undefined;

    if (!validMax || items.length <= validMax) {
      return items.map((item, index) => ({
        kind: 'item',
        item,
        isCurrent: index === items.length - 1
      }));
    }

    const first = items.slice(0, 2).map((item) => ({ kind: 'item' as const, item, isCurrent: false }));
    const last = items[items.length - 1];
    return last
      ? [...first, { kind: 'ellipsis' as const }, { kind: 'item' as const, item: last, isCurrent: true }]
      : first;
  }

  private _upgradeProperty(prop: string) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = (this as any)[prop];
      delete (this as any)[prop];
      (this as any)[prop] = value;
    }
  }
}

if (!customElements.get('nds-breadcrumbs')) {
  customElements.define('nds-breadcrumbs', NdsBreadcrumbs);
}
