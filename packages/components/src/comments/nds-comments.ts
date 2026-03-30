type CommentItem = {
  id: string;
  initials: string;
  author: string;
  timestamp: string;
  text: string;
};

const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      --nds-comments-bg: #1b1b1b;
      --nds-comments-border: rgba(255, 255, 255, 0.1);
      --nds-comments-title: #ffffff;
      --nds-comments-text: #e9e9e9;
      --nds-comments-muted: #b8b8b8;
      --nds-comments-placeholder: #707070;
      --nds-comments-accent: #824ace;
      --nds-comments-input-bg: rgba(255, 255, 255, 0.02);

      display: inline-flex;
      width: min(480px, 100%);
      color: var(--nds-comments-text);
      font-family: var(--font-family-base, system-ui, sans-serif);
    }

    .card {
      width: 100%;
      border-radius: 24px;
      border: 1px solid var(--nds-comments-border);
      background: var(--nds-comments-bg);
      overflow: hidden;
      box-shadow: 0 14px 28px rgba(0, 0, 0, 0.18);
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 22px 26px;
      border-bottom: 1px solid var(--nds-comments-border);
    }

    .header-title {
      color: var(--nds-comments-title);
      font-size: 18px;
      font-weight: 700;
      line-height: 1.3;
    }

    .header-actions {
      display: inline-flex;
      align-items: center;
      gap: 18px;
    }

    .icon-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      border: 0;
      background: transparent;
      color: var(--nds-comments-title);
      cursor: pointer;
      font-size: 16px;
      line-height: 1;
      padding: 0;
    }

    .body {
      padding: 18px 26px 18px;
      display: grid;
      gap: 18px;
    }

    .comment {
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: start;
      gap: 14px;
    }

    .avatar {
      width: 40px;
      height: 40px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--nds-comments-accent);
      color: #ffffff;
      font-size: 12px;
      font-weight: 700;
      line-height: 1;
      flex: 0 0 auto;
    }

    .meta {
      display: flex;
      align-items: baseline;
      gap: 6px;
      flex-wrap: wrap;
    }

    .author {
      font-size: 14px;
      font-weight: 700;
      color: var(--nds-comments-title);
    }

    .timestamp {
      font-size: 12px;
      color: var(--nds-comments-muted);
    }

    .text {
      margin-top: 4px;
      color: var(--nds-comments-text);
      font-size: 14px;
      line-height: 1.45;
    }

    .delete {
      border: 0;
      background: transparent;
      color: var(--nds-comments-title);
      cursor: pointer;
      font-size: 16px;
      line-height: 1;
      padding: 4px;
      margin-top: 2px;
    }

    .delete:hover,
    .icon-button:hover {
      opacity: 0.85;
    }

    .input {
      width: 100%;
      min-height: 44px;
      box-sizing: border-box;
      border-radius: 4px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: var(--nds-comments-input-bg);
      color: var(--nds-comments-text);
      padding: 10px 14px;
      font: inherit;
      resize: none;
      outline: none;
    }

    .input::placeholder {
      color: var(--nds-comments-placeholder);
    }

    .input:focus {
      border-color: rgba(130, 74, 206, 0.5);
    }

    .empty {
      color: var(--nds-comments-muted);
      font-size: 13px;
      line-height: 1.4;
    }

    :host([show-header='false']) .header {
      display: none;
    }

    :host([variant='comment-item']) .card {
      background: transparent;
      border-radius: 0;
      border: 0;
      box-shadow: none;
    }

    :host([variant='comment-item']) .body {
      padding: 0;
    }

    :host([variant='comment-item']) .input,
    :host([variant='comment-input']) .comment,
    :host([variant='comment-input']) .header,
    :host([variant='comment-input-typing']) .comment,
    :host([variant='comment-input-typing']) .header {
      display: none;
    }

    :host([variant='comment-input']) .card,
    :host([variant='comment-input-typing']) .card {
      background: transparent;
      border: 0;
      box-shadow: none;
      border-radius: 0;
    }

    :host([variant='comment-input']) .body,
    :host([variant='comment-input-typing']) .body {
      padding: 0;
    }
  </style>
  <div class="card" part="card">
    <div class="header" part="header">
      <div class="header-title"></div>
      <div class="header-actions">
        <button class="icon-button confirm" type="button" aria-label="confirm">✓</button>
        <button class="icon-button close" type="button" aria-label="close">×</button>
      </div>
    </div>
    <div class="body" part="body">
      <div class="comments-list" part="comments-list"></div>
      <textarea class="input" part="input" rows="1"></textarea>
    </div>
  </div>
`;

export class NdsComments extends HTMLElement {
  static get observedAttributes() {
    return ['comments', 'input-placeholder', 'is-typing', 'show-header', 'header-title', 'variant'];
  }

  private _titleEl: HTMLDivElement | null = null;
  private _listEl: HTMLDivElement | null = null;
  private _inputEl: HTMLTextAreaElement | null = null;
  private _comments: CommentItem[] = [];

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.appendChild(template.content.cloneNode(true));
    this._titleEl = root.querySelector('.header-title');
    this._listEl = root.querySelector('.comments-list');
    this._inputEl = root.querySelector('.input');
    this._handleDelete = this._handleDelete.bind(this);
    this._handleConfirm = this._handleConfirm.bind(this);
    this._handleClose = this._handleClose.bind(this);
    this._handleSubmit = this._handleSubmit.bind(this);
  }

  connectedCallback() {
    ['comments', 'inputPlaceholder', 'isTyping', 'showHeader', 'headerTitle', 'variant'].forEach((prop) => this._upgradeProperty(prop));
    this.shadowRoot?.querySelector('.confirm')?.addEventListener('click', this._handleConfirm);
    this.shadowRoot?.querySelector('.close')?.addEventListener('click', this._handleClose);
    this._inputEl?.addEventListener('change', this._handleSubmit);
    this._sync();
  }

  disconnectedCallback() {
    this.shadowRoot?.querySelector('.confirm')?.removeEventListener('click', this._handleConfirm);
    this.shadowRoot?.querySelector('.close')?.removeEventListener('click', this._handleClose);
    this._inputEl?.removeEventListener('change', this._handleSubmit);
  }

  attributeChangedCallback() {
    this._sync();
  }

  private _parseComments(): CommentItem[] {
    const raw = this.getAttribute('comments');
    if (!raw) return [];

    try {
      const parsed = JSON.parse(raw) as CommentItem[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private _sync() {
    this._comments = this._parseComments();

    if (this._titleEl) {
      this._titleEl.textContent = this.getAttribute('header-title') ?? 'Comments';
    }

    if (this._inputEl) {
      this._inputEl.placeholder = this.getAttribute('input-placeholder') ?? 'Start Typing';
      this._inputEl.value = this.hasAttribute('is-typing') ? 'Typing comment..' : '';
    }

    this._renderComments();
  }

  private _renderComments() {
    if (!this._listEl) return;
    this._listEl.innerHTML = '';

    if (this._comments.length === 0 && this.getAttribute('variant') !== 'comment-input' && this.getAttribute('variant') !== 'comment-input-typing') {
      const empty = document.createElement('div');
      empty.className = 'empty';
      empty.textContent = 'No comments yet.';
      this._listEl.appendChild(empty);
      return;
    }

    this._comments.forEach((comment) => {
      const row = document.createElement('div');
      row.className = 'comment';
      row.dataset.id = comment.id;

      const avatar = document.createElement('div');
      avatar.className = 'avatar';
      avatar.textContent = comment.initials;

      const content = document.createElement('div');

      const meta = document.createElement('div');
      meta.className = 'meta';

      const author = document.createElement('span');
      author.className = 'author';
      author.textContent = comment.author;

      const timestamp = document.createElement('span');
      timestamp.className = 'timestamp';
      timestamp.textContent = `• ${comment.timestamp}`;

      const text = document.createElement('div');
      text.className = 'text';
      text.textContent = comment.text;

      meta.appendChild(author);
      meta.appendChild(timestamp);
      content.appendChild(meta);
      content.appendChild(text);

      const deleteButton = document.createElement('button');
      deleteButton.className = 'delete';
      deleteButton.type = 'button';
      deleteButton.setAttribute('aria-label', 'delete comment');
      deleteButton.textContent = '🗑';
      deleteButton.dataset.id = comment.id;
      deleteButton.addEventListener('click', this._handleDelete);

      row.appendChild(avatar);
      row.appendChild(content);
      row.appendChild(deleteButton);
      this._listEl?.appendChild(row);
    });
  }

  private _handleDelete(event: Event) {
    const button = event.currentTarget as HTMLButtonElement | null;
    const id = button?.dataset.id;
    if (!id) return;

    this._comments = this._comments.filter((comment) => comment.id !== id);
    this.setAttribute('comments', JSON.stringify(this._comments));
    this.dispatchEvent(
      new CustomEvent('comment-delete', {
        detail: { commentId: id },
        bubbles: true,
        composed: true
      })
    );
  }

  private _handleConfirm() {
    this.dispatchEvent(new CustomEvent('header-confirm', { bubbles: true, composed: true }));
  }

  private _handleClose() {
    this.dispatchEvent(new CustomEvent('header-close', { bubbles: true, composed: true }));
  }

  private _handleSubmit() {
    if (!this._inputEl) return;
    const value = this._inputEl.value.trim();
    if (!value || this.hasAttribute('is-typing')) return;
    this.dispatchEvent(new CustomEvent('comment-submit', { detail: { comment: value }, bubbles: true, composed: true }));
  }

  private _upgradeProperty(prop: string) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = (this as any)[prop];
      delete (this as any)[prop];
      (this as any)[prop] = value;
    }
  }
}

if (!customElements.get('nds-comments')) {
  customElements.define('nds-comments', NdsComments);
}
