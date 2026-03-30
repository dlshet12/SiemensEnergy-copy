import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/avatar';

const FEMALE_AVATAR =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
      <defs>
        <linearGradient id="bg1" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#6E523C"/>
          <stop offset="100%" stop-color="#2F241B"/>
        </linearGradient>
      </defs>
      <rect width="96" height="96" fill="url(#bg1)"/>
      <circle cx="48" cy="37" r="21" fill="#EBC3A4"/>
      <path d="M24 85c4-18 16-28 24-28s20 10 24 28H24z" fill="#111827"/>
      <path d="M24 38c4-16 14-26 24-26s20 10 24 26c-4-5-10-8-24-8s-20 3-24 8z" fill="#2C1B12"/>
    </svg>
  `);

const MALE_AVATAR =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
      <defs>
        <linearGradient id="bg2" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#8AA0B7"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>
      </defs>
      <rect width="96" height="96" fill="url(#bg2)"/>
      <circle cx="48" cy="34" r="19" fill="#E8C09D"/>
      <path d="M19 85c4-16 16-28 29-28s25 12 29 28H19z" fill="#0F172A"/>
      <path d="M20 84h56L60 58H36L20 84z" fill="#E5E7EB"/>
      <path d="M37 58l11 11 11-11-5-7H42l-5 7z" fill="#1E293B"/>
      <path d="M27 34c2-14 11-23 21-23s19 9 21 23c-6-4-15-7-21-7s-15 3-21 7z" fill="#1F2937"/>
    </svg>
  `);

const meta: Meta = {
  title: 'Components/Avatar',
  component: 'nds-avatar',
  args: {
    variant: 'initials',
    initials: 'EJ',
    size: 'xl',
    showBadge: false,
    badgeContent: '2',
    src: FEMALE_AVATAR,
    alt: 'Avatar image'
  },
  argTypes: {
    variant: { control: 'select', options: ['initials', 'image', 'icon-profile', 'icon-organization'] },
    initials: { control: 'text' },
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    showBadge: { control: 'boolean' },
    badgeContent: { control: 'text' },
    src: { control: 'text' },
    alt: { control: 'text' }
  }
};

export default meta;

type Story = StoryObj<{
  variant: 'initials' | 'image' | 'icon-profile' | 'icon-organization';
  initials: string;
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showBadge: boolean;
  badgeContent: string;
  src: string;
  alt: string;
}>;

function createAvatar(args: {
  variant?: 'initials' | 'image' | 'icon-profile' | 'icon-organization';
  initials?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showBadge?: boolean;
  badgeContent?: string;
  src?: string;
  alt?: string;
}) {
  const el = document.createElement('nds-avatar');
  if (args.variant) el.setAttribute('variant', args.variant);
  if (args.initials) el.setAttribute('initials', args.initials);
  if (args.size) el.setAttribute('size', args.size);
  if (args.showBadge) el.setAttribute('show-badge', '');
  if (args.badgeContent !== undefined) el.setAttribute('badge-content', args.badgeContent);
  if (args.src) el.setAttribute('src', args.src);
  if (args.alt) el.setAttribute('alt', args.alt);
  return el;
}

function createDarkPanel() {
  const panel = document.createElement('div');
  panel.setAttribute('data-theme', 'dark');
  // panel.style.cssText = 'padding: 24px; background: #0D0D0D; border-radius: 12px;';
  return panel;
}

const SIZE_ORDER: Array<{ size: 'xl' | 'lg' | 'md' | 'sm' | 'xs'; label: string }> = [
  { size: 'xl', label: 'XL (72px)' },
  { size: 'lg', label: 'LG (52px)' },
  { size: 'md', label: 'MD (40px)' },
  { size: 'sm', label: 'SM (32px)' },
  { size: 'xs', label: 'XS (24px)' }
];

function addRow(root: HTMLElement, title: string, buildAvatar: (size: 'xl' | 'lg' | 'md' | 'sm' | 'xs') => HTMLElement) {
  const section = document.createElement('div');
  section.style.cssText = 'display: grid; gap: 16px;';

  const heading = document.createElement('div');
  heading.textContent = title;
  heading.style.cssText = 'font-size: 18px; font-weight: 600; color: #f5f5f5;';
  section.appendChild(heading);

  const row = document.createElement('div');
  row.style.cssText = 'display: grid; grid-template-columns: repeat(5, minmax(80px, 1fr)); gap: 18px; align-items: end;';

  SIZE_ORDER.forEach((item) => {
    const cell = document.createElement('div');
    cell.style.cssText = 'display: grid; justify-items: center; gap: 10px;';
    cell.appendChild(buildAvatar(item.size));

    const label = document.createElement('div');
    label.textContent = item.label;
    label.style.cssText = 'font-size: 12px; color: #f5f5f5; text-align: center;';
    cell.appendChild(label);

    row.appendChild(cell);
  });

  section.appendChild(row);
  root.appendChild(section);
}

function createGroupRow(items: HTMLElement[]) {
  const row = document.createElement('div');
  row.style.cssText = 'display: flex; align-items: center;';

  items.forEach((item, index) => {
    item.style.marginLeft = index === 0 ? '0' : '-8px';
    row.appendChild(item);
  });

  return row;
}

function createMoreBadge(text: string, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') {
  const el = document.createElement('div');
  const pxMap: Record<string, string> = { xs: '24px', sm: '32px', md: '40px', lg: '52px', xl: '72px' };
  el.textContent = text;
  el.style.cssText = [
    `width: ${pxMap[size]}`,
    `height: ${pxMap[size]}`,
    'border-radius: 999px',
    'display: inline-flex',
    'align-items: center',
    'justify-content: center',
    'background: #3d3d3d',
    'color: #ffffff',
    'font-family: var(--font-family-base, system-ui, sans-serif)',
    'font-size: 12px',
    'font-weight: 600',
    'box-sizing: border-box',
    'border: 1px solid rgba(255,255,255,0.08)'
  ].join('; ');
  return el;
}

export const Playground: Story = {
  render: (args) => {
    const root = createDarkPanel();
    root.style.display = 'flex';
    root.style.justifyContent = 'center';
    root.appendChild(createAvatar(args));
    return root;
  }
};

export const InitialsVariants: Story = {
  render: () => {
    const root = createDarkPanel();
    addRow(root, 'Initials Variants', (size) => createAvatar({ variant: 'initials', initials: 'EJ', size }));
    return root;
  }
};

export const ImageVariants: Story = {
  render: () => {
    const root = createDarkPanel();
    addRow(root, 'Image Variants', (size) =>
      createAvatar({ variant: 'image', size, src: size === 'xl' || size === 'md' ? FEMALE_AVATAR : MALE_AVATAR, alt: 'Team member' })
    );
    return root;
  }
};

export const IconProfileVariants: Story = {
  render: () => {
    const root = createDarkPanel();
    addRow(root, 'Icon Profile Variants', (size) => createAvatar({ variant: 'icon-profile', size }));
    return root;
  }
};

export const IconOrganizationVariants: Story = {
  render: () => {
    const root = createDarkPanel();
    addRow(root, 'Icon Organization Variants', (size) => createAvatar({ variant: 'icon-organization', size }));
    return root;
  }
};

export const WithBadge: Story = {
  render: () => {
    const root = createDarkPanel();
    const stack = document.createElement('div');
    stack.style.cssText = 'display: grid; grid-template-columns: repeat(5, max-content); gap: 28px; justify-content: center; align-items: start;';

    const items = [
      {
        avatar: createAvatar({ variant: 'initials', initials: 'EJ', size: 'xl', showBadge: true, badgeContent: '7' }),
        label: 'XL with badge'
      },
      {
        avatar: createAvatar({ variant: 'initials', initials: 'AB', size: 'lg', showBadge: true, badgeContent: '99' }),
        label: 'LG with badge'
      },
      {
        avatar: createAvatar({ variant: 'image', size: 'md', src: FEMALE_AVATAR, alt: 'Team member', showBadge: true, badgeContent: '3' }),
        label: 'MD with badge'
      },
      {
        avatar: createAvatar({ variant: 'icon-profile', size: 'sm', showBadge: true, badgeContent: '' }),
        label: 'SM with dot'
      },
      {
        avatar: createAvatar({ variant: 'icon-organization', size: 'xs', showBadge: true, badgeContent: '' }),
        label: 'XS with dot'
      }
    ];

    items.forEach((item) => {
      const cell = document.createElement('div');
      cell.style.cssText = 'display: grid; justify-items: center; gap: 10px;';
      cell.appendChild(item.avatar);

      const label = document.createElement('div');
      label.textContent = item.label;
      label.style.cssText = 'font-size: 12px; color: #f5f5f5; text-align: center;';
      cell.appendChild(label);
      stack.appendChild(cell);
    });

    root.appendChild(stack);
    return root;
  }
};

export const Groups: Story = {
  render: () => {
    const root = createDarkPanel();
    const stack = document.createElement('div');
    stack.style.cssText = 'display: grid; gap: 28px; justify-content: center;';

    const groups = [
      {
        title: 'Small (24px)',
        content: [
          createGroupRow([
            createAvatar({ variant: 'initials', initials: 'EJ', size: 'xs' }),
            createAvatar({ variant: 'image', size: 'xs', src: MALE_AVATAR, alt: 'Team member' }),
            createMoreBadge('+1', 'xs')
          ]),
          createGroupRow([
            createAvatar({ variant: 'initials', initials: 'EJ', size: 'xs' }),
            createAvatar({ variant: 'image', size: 'xs', src: FEMALE_AVATAR, alt: 'Team member' }),
            createAvatar({ variant: 'icon-organization', size: 'xs' }),
            createMoreBadge('+1', 'xs')
          ]),
          createGroupRow([
            createAvatar({ variant: 'initials', initials: 'VI', size: 'xs' }),
            createAvatar({ variant: 'icon-profile', size: 'xs' }),
            createAvatar({ variant: 'image', size: 'xs', src: MALE_AVATAR, alt: 'Team member' }),
            createAvatar({ variant: 'initials', initials: 'CD', size: 'xs' }),
            createMoreBadge('+1', 'xs')
          ])
        ]
      },
      {
        title: 'Medium (32px)',
        content: [
          createGroupRow([
            createAvatar({ variant: 'icon-profile', size: 'sm' }),
            createAvatar({ variant: 'initials', initials: 'AB', size: 'sm' }),
            createMoreBadge('+1', 'sm')
          ]),
          createGroupRow([
            createAvatar({ variant: 'image', size: 'sm', src: FEMALE_AVATAR, alt: 'Team member' }),
            createAvatar({ variant: 'image', size: 'sm', src: MALE_AVATAR, alt: 'Team member' }),
            createAvatar({ variant: 'initials', initials: 'CD', size: 'sm' }),
            createMoreBadge('+1', 'sm')
          ]),
          createGroupRow([
            createAvatar({ variant: 'initials', initials: 'EJ', size: 'sm' }),
            createAvatar({ variant: 'image', size: 'sm', src: MALE_AVATAR, alt: 'Team member' }),
            createAvatar({ variant: 'icon-organization', size: 'sm' }),
            createAvatar({ variant: 'initials', initials: 'AB', size: 'sm' }),
            createAvatar({ variant: 'icon-profile', size: 'sm' }),
            createMoreBadge('+1', 'sm')
          ])
        ]
      },
      {
        title: 'Large (40px)',
        content: [
          createGroupRow([
            createAvatar({ variant: 'initials', initials: 'EJ', size: 'md' }),
            createAvatar({ variant: 'image', size: 'md', src: FEMALE_AVATAR, alt: 'Team member' }),
            createMoreBadge('+1', 'md')
          ]),
          createGroupRow([
            createAvatar({ variant: 'image', size: 'md', src: MALE_AVATAR, alt: 'Team member' }),
            createAvatar({ variant: 'image', size: 'md', src: FEMALE_AVATAR, alt: 'Team member' }),
            createAvatar({ variant: 'initials', initials: 'CD', size: 'md' }),
            createMoreBadge('+1', 'md')
          ]),
          createGroupRow([
            createAvatar({ variant: 'initials', initials: 'TJ', size: 'md' }),
            createAvatar({ variant: 'image', size: 'md', src: FEMALE_AVATAR, alt: 'Team member' }),
            createAvatar({ variant: 'image', size: 'md', src: MALE_AVATAR, alt: 'Team member' }),
            createAvatar({ variant: 'icon-profile', size: 'md' }),
            createAvatar({ variant: 'initials', initials: 'AB', size: 'md' }),
            createMoreBadge('+1', 'md')
          ])
        ]
      }
    ];

    groups.forEach((group) => {
      const section = document.createElement('div');
      section.style.cssText = 'display: grid; gap: 12px; justify-items: center;';

      const title = document.createElement('div');
      title.textContent = group.title;
      title.style.cssText = 'font-size: 14px; font-weight: 600; color: #f5f5f5;';
      section.appendChild(title);

      group.content.forEach((row) => section.appendChild(row));
      stack.appendChild(section);
    });

    root.appendChild(stack);
    return root;
  }
};
