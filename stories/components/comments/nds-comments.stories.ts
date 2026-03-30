import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/comments';

type CommentItem = {
  id: string;
  initials: string;
  author: string;
  timestamp: string;
  text: string;
};

const BASE_COMMENT: CommentItem = {
  id: 'comment-1',
  initials: 'JH',
  author: 'Jane Hopper',
  timestamp: 'Today, 11:55',
  text: 'Enter your comment here...'
};

const meta: Meta = {
  title: 'Components/Comments',
  component: 'nds-comments',
  args: {
    comments: [BASE_COMMENT],
    inputPlaceholder: 'Start Typing',
    isTyping: false,
    showHeader: true,
    headerTitle: 'Comments'
  },
  argTypes: {
    comments: { control: 'object' },
    inputPlaceholder: { control: 'text' },
    isTyping: { control: 'boolean' },
    showHeader: { control: 'boolean' },
    headerTitle: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<{
  comments: CommentItem[];
  inputPlaceholder: string;
  isTyping: boolean;
  showHeader: boolean;
  headerTitle: string;
}>;

function createComments(args?: {
  comments?: CommentItem[];
  inputPlaceholder?: string;
  isTyping?: boolean;
  showHeader?: boolean;
  headerTitle?: string;
  variant?: 'default' | 'comment-item' | 'comment-input' | 'comment-input-typing';
}) {
  const el = document.createElement('nds-comments');
  el.setAttribute('comments', JSON.stringify(args?.comments ?? [BASE_COMMENT]));
  if (args?.inputPlaceholder) el.setAttribute('input-placeholder', args.inputPlaceholder);
  if (args?.isTyping) el.setAttribute('is-typing', '');
  if (args?.showHeader === false) el.setAttribute('show-header', 'false');
  if (args?.headerTitle) el.setAttribute('header-title', args.headerTitle);
  if (args?.variant && args.variant !== 'default') el.setAttribute('variant', args.variant);
  return el;
}

function createPanel(content: HTMLElement) {
  const root = document.createElement('div');
  root.setAttribute('data-theme', 'dark');
  root.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px; display: flex; justify-content: center;';
  root.appendChild(content);
  return root;
}

function cloneComments(count: number) {
  return Array.from({ length: count }, (_, index) => ({
    ...BASE_COMMENT,
    id: `comment-${index + 1}`
  }));
}

export const Docs: Story = {
  render: (args) => createPanel(createComments(args))
};

export const Default: Story = {
  render: () => createPanel(createComments({ comments: [BASE_COMMENT] }))
};

export const WithTyping: Story = {
  render: () => createPanel(createComments({ comments: [BASE_COMMENT], isTyping: true, inputPlaceholder: 'Typing comment..' }))
};

export const TwoComments: Story = {
  render: () => createPanel(createComments({ comments: cloneComments(2) }))
};

export const ThreeComments: Story = {
  render: () => createPanel(createComments({ comments: cloneComments(3) }))
};

export const FourComments: Story = {
  render: () => createPanel(createComments({ comments: cloneComments(4) }))
};

export const WithoutHeader: Story = {
  render: () => createPanel(createComments({ comments: [BASE_COMMENT], showHeader: false }))
};

export const StandaloneCommentItem: Story = {
  render: () => createPanel(createComments({ comments: [BASE_COMMENT], variant: 'comment-item', showHeader: false }))
};

export const StandaloneCommentInput: Story = {
  render: () => createPanel(createComments({ comments: [], variant: 'comment-input', showHeader: false }))
};

export const StandaloneCommentInputTyping: Story = {
  render: () =>
    createPanel(
      createComments({
        comments: [],
        variant: 'comment-input-typing',
        isTyping: true,
        inputPlaceholder: 'Typing comment..',
        showHeader: false
      })
    )
};

export const AllVariants: Story = {
  render: () => {
    const root = document.createElement('div');
    root.setAttribute('data-theme', 'dark');
    root.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px; overflow-x: auto;';

    const grid = document.createElement('div');
    grid.style.cssText = 'display: flex; gap: 18px; align-items: start; min-width: max-content;';

    grid.appendChild(createComments({ comments: [BASE_COMMENT] }));
    grid.appendChild(createComments({ comments: cloneComments(2) }));
    grid.appendChild(createComments({ comments: cloneComments(3) }));

    root.appendChild(grid);
    return root;
  }
};
