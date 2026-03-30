type AccordionItem = {
  id: string;
  title: string;
  content?: string;
  linkLabel?: string;
  linkHref?: string;
  open?: boolean;
};

const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-accordion-bg: #1b1b1b;
      --nds-accordion-border: rgba(255, 255, 255, 0.1);
      --nds-accordion-text: #ffffff;
      --nds-accordion-muted: #d5d5d5;
      --nds-accordion-link: #c89fff;
      --nds-accordion-panel-bg: linear-gradient(180deg, rgba(255, 255, 255, 0.03), rgba(255, 255, 255, 0.01));
      --nds-accordion-chevron: #ffffff;
      --nds-accordion-padding-y: 16px;
      --nds-accordion-padding-x: 18px;
      --nds-accordion-title-size: 14px;
      --nds-accordion-content-size: 13px;

      display: block;
      color: var(--nds-accordion-text);
      font-family: var(--font-family-base, system-ui, sans-serif);
    }

    :host([size='sm']) {
      --nds-accordion-padding-y: 12px;
      --nds-accordion-padding-x: 16px;
      --nds-accordion-title-size: 13px;
      --nds-accordion-content-size: 12px;
    }

    :host([size='lg']) {
      --nds-accordion-padding-y: 20px;
      --nds-accordion-padding-x: 20px;
      --nds-accordion-title-size: 15px;
      --nds-accordion-content-size: 14px;
    }

    .accordion {
      border-radius: 8px;
      overflow: hidden;
      background: var(--nds-accordion-bg);
    }

    .item + .item {
      border-top: 1px solid var(--nds-accordion-border);
    }

    .header {
      width: 100%;
      border: 0;
      background: var(--nds-accordion-panel-bg);
      color: var(--nds-accordion-text);
      padding: var(--nds-accordion-padding-y) var(--nds-accordion-padding-x);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      text-align: left;
      cursor: pointer;
      font: inherit;
    }

    .header:hover {
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
    }

    .header:focus-visible {
      outline: 2px solid rgba(130, 74, 206, 0.45);
      outline-offset: -2px;
    }

    .header-main {
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 12px;
      flex: 1 1 auto;
    }

    .chevron {
      width: 8px;
      height: 8px;
      border-right: 1.5px solid var(--nds-accordion-chevron);
      border-bottom: 1.5px solid var(--nds-accordion-chevron);
      transform: rotate(45deg);
      transition: transform 150ms ease-out;
      flex: 0 0 auto;
      margin-top: -2px;
    }

    .item[data-open='true'] .chevron {
      transform: rotate(225deg);
      margin-top: 3px;
    }

    .title {
      font-size: var(--nds-accordion-title-size);
      font-weight: 600;
      line-height: 1.3;
      color: var(--nds-accordion-text);
      min-width: 0;
    }

    .header-link {
      color: var(--nds-accordion-link);
      font-size: 12px;
      line-height: 1.3;
      text-decoration: underline;
      text-underline-offset: 2px;
      flex: 0 0 auto;
    }

    .content {
      display: none;
      padding: 0 var(--nds-accordion-padding-x) var(--nds-accordion-padding-y) calc(var(--nds-accordion-padding-x) + 20px);
      color: var(--nds-accordion-muted);
      font-size: var(--nds-accordion-content-size);
      line-height: 1.55;
      background: rgba(255, 255, 255, 0.015);
    }

    .item[data-open='true'] .content {
      display: block;
    }

    .content :where(p, ul, ol) {
      margin: 0;
    }

    .content :where(ul, ol) {
      padding-left: 20px;
    }

    .content :where(li + li, p + p, p + ul, ul + p) {
      margin-top: 8px;
    }
  </style>
  <div class="accordion" part="accordion"></div>
`;

export class NdsAccordion extends HTMLElement {
  static get observedAttributes() {
    return ['items', 'type', 'collapsible', 'size', 'default-value', 'value', 'default-values', 'values'];
  }

  private _container: HTMLDivElement | null = null;
  private _openValues = new Set<string>();
  private _initialized = false;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._container = root.querySelector('.accordion');
    this._handleHeaderClick = this._handleHeaderClick.bind(this);
    this._handleLinkClick = this._handleLinkClick.bind(this);
  }

  connectedCallback() {
    ['items', 'type', 'collapsible', 'size', 'default-value', 'value', 'default-values', 'values'].forEach((prop) =>
      this._upgradeProperty(prop)
    );
    this._ensureOpenValues();
    this._render();
  }

  attributeChangedCallback() {
    this._ensureOpenValues();
    this._render();
  }

  private _getItems(): AccordionItem[] {
    const raw = this.getAttribute('items');
    if (!raw) return [];

    try {
      const parsed = JSON.parse(raw) as AccordionItem[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private _getType() {
    return this.getAttribute('type') === 'multiple' ? 'multiple' : 'single';
  }

  private _isCollapsible() {
    return this.getAttribute('collapsible') !== 'false';
  }

  private _parseStringArray(value: string | null): string[] {
    if (!value) return [];
    try {
      const parsed = JSON.parse(value) as string[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private _ensureOpenValues() {
    const type = this._getType();
    const items = this._getItems();
    const controlledValue = this.getAttribute('value');
    const controlledValues = this._parseStringArray(this.getAttribute('values'));

    if (type === 'single' && controlledValue) {
      this._openValues = new Set([controlledValue]);
      this._initialized = true;
      return;
    }

    if (type === 'multiple' && controlledValues.length > 0) {
      this._openValues = new Set(controlledValues);
      this._initialized = true;
      return;
    }

    if (this._initialized) {
      return;
    }

    if (type === 'single') {
      const defaultValue = this.getAttribute('default-value');
      const itemOpen = items.find((item) => item.open)?.id;
      const initial = defaultValue || itemOpen;
      this._openValues = initial ? new Set([initial]) : new Set();
    } else {
      const defaults = this._parseStringArray(this.getAttribute('default-values'));
      const itemDefaults = items.filter((item) => item.open).map((item) => item.id);
      this._openValues = new Set(defaults.length > 0 ? defaults : itemDefaults);
    }

    this._initialized = true;
  }

  private _render() {
    if (!this._container) return;

    const items = this._getItems();
    this._container.innerHTML = '';

    items.forEach((item) => {
      const section = document.createElement('section');
      section.className = 'item';
      section.dataset.open = this._openValues.has(item.id) ? 'true' : 'false';

      const header = document.createElement('button');
      header.className = 'header';
      header.type = 'button';
      header.dataset.id = item.id;
      header.setAttribute('aria-expanded', this._openValues.has(item.id) ? 'true' : 'false');

      const headerMain = document.createElement('span');
      headerMain.className = 'header-main';

      const chevron = document.createElement('span');
      chevron.className = 'chevron';
      chevron.setAttribute('aria-hidden', 'true');

      const title = document.createElement('span');
      title.className = 'title';
      title.textContent = item.title;

      headerMain.appendChild(chevron);
      headerMain.appendChild(title);
      header.appendChild(headerMain);

      if (item.linkLabel) {
        const link = document.createElement('a');
        link.className = 'header-link';
        link.href = item.linkHref || '#';
        link.textContent = item.linkLabel;
        link.dataset.stopToggle = 'true';
        link.addEventListener('click', this._handleLinkClick);
        header.appendChild(link);
      }

      header.addEventListener('click', this._handleHeaderClick);

      const content = document.createElement('div');
      content.className = 'content';
      content.innerHTML = item.content || '';

      section.appendChild(header);
      section.appendChild(content);
      this._container?.appendChild(section);
    });
  }

  private _handleLinkClick(event: Event) {
    event.stopPropagation();
  }

  private _handleHeaderClick(event: Event) {
    const button = event.currentTarget as HTMLButtonElement | null;
    const id = button?.dataset.id;
    if (!id) return;

    const type = this._getType();
    const next = new Set(this._openValues);
    const isOpen = next.has(id);

    if (type === 'single') {
      if (isOpen) {
        if (this._isCollapsible()) {
          next.clear();
        }
      } else {
        next.clear();
        next.add(id);
      }
      this._openValues = next;
      this.setAttribute('value', Array.from(next)[0] ?? '');
      if (next.size === 0) {
        this.removeAttribute('value');
      }
      this.dispatchEvent(new CustomEvent('change', { detail: { value: Array.from(next)[0] ?? null }, bubbles: true, composed: true }));
    } else {
      if (isOpen) {
        next.delete(id);
      } else {
        next.add(id);
      }
      this._openValues = next;
      this.setAttribute('values', JSON.stringify(Array.from(next)));
      this.dispatchEvent(new CustomEvent('change', { detail: { values: Array.from(next) }, bubbles: true, composed: true }));
    }

    this._render();
  }

  private _upgradeProperty(prop: string) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = (this as any)[prop];
      delete (this as any)[prop];
      (this as any)[prop] = value;
    }
  }
}

if (!customElements.get('nds-accordion')) {
  customElements.define('nds-accordion', NdsAccordion);
}
