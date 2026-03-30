import type { Meta, StoryObj } from '@storybook/web-components';
import '../../../packages/components/src/accordion';

type AccordionItem = {
  id: string;
  title: string;
  content?: string;
  linkLabel?: string;
  linkHref?: string;
  open?: boolean;
};

const PLAYGROUND_ITEMS: AccordionItem[] = [
  {
    id: 'panel-1',
    title: 'This is panel header',
    content:
      '<p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>'
  },
  {
    id: 'panel-2',
    title: 'Another panel header',
    content: '<p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>'
  },
  {
    id: 'panel-3',
    title: 'Third panel header',
    content: '<p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
    open: true
  }
];

const meta: Meta = {
  title: 'Components/Accordion',
  component: 'nds-accordion',
  args: {
    size: 'md',
    type: 'single',
    collapsible: true,
    items: PLAYGROUND_ITEMS
  },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    type: { control: 'select', options: ['single', 'multiple'] },
    collapsible: { control: 'boolean' },
    items: { control: 'object' }
  }
};

export default meta;

type Story = StoryObj<{
  size: 'sm' | 'md' | 'lg';
  type: 'single' | 'multiple';
  collapsible: boolean;
  items: AccordionItem[];
}>;

function createAccordion(args: {
  size?: 'sm' | 'md' | 'lg';
  type?: 'single' | 'multiple';
  collapsible?: boolean;
  items?: AccordionItem[];
  defaultValue?: string;
  defaultValues?: string[];
}) {
  const el = document.createElement('nds-accordion');
  el.setAttribute('items', JSON.stringify(args.items ?? PLAYGROUND_ITEMS));
  if (args.size) el.setAttribute('size', args.size);
  if (args.type) el.setAttribute('type', args.type);
  el.setAttribute('collapsible', String(args.collapsible ?? true));
  if (args.defaultValue) el.setAttribute('default-value', args.defaultValue);
  if (args.defaultValues) el.setAttribute('default-values', JSON.stringify(args.defaultValues));
  return el;
}

function createPanel(content: HTMLElement) {
  const root = document.createElement('div');
  root.setAttribute('data-theme', 'dark');
  root.style.cssText = 'padding: 32px; background: #0D0D0D; border-radius: 12px;';
  root.appendChild(content);
  return root;
}

export const Playground: Story = {
  render: (args) => createPanel(createAccordion(args))
};

export const Single: Story = {
  render: () =>
    createPanel(
      createAccordion({
        type: 'single',
        collapsible: true,
        defaultValue: 'panel-3',
        items: [
          { id: 'a11y', title: 'Is it accessible?', content: '<p>Accordion content is announced and connected to its trigger for assistive technologies.</p>' },
          { id: 'styled', title: 'Is it styled?', content: '<p>Headers, borders, and spacing follow the dark themed visual language from the design system.</p>' },
          { id: 'animated', title: 'Can it be animated?', content: '<p>Yes. The content area can reveal rich content such as text, loaders, and supporting UI.</p>' }
        ]
      })
    )
};

export const Multiple: Story = {
  render: () =>
    createPanel(
      createAccordion({
        type: 'multiple',
        defaultValues: ['first-item', 'second-item'],
        items: [
          { id: 'first-item', title: 'First Item', content: '<p>Multiple mode allows several sections to stay open at once.</p>' },
          { id: 'second-item', title: 'Second Item', content: '<p>This is useful when users compare different settings or content blocks.</p>' },
          { id: 'third-item', title: 'Third Item', content: '<p>You can still open and close individual rows independently.</p>' }
        ]
      })
    )
};

export const WithLinks: Story = {
  render: () =>
    createPanel(
      createAccordion({
        type: 'single',
        items: [
          {
            id: 'link-1',
            title: 'Panel with link',
            linkLabel: 'Hyperlink',
            linkHref: '#',
            content: '<p>The right aligned link can open related documentation or a contextual action.</p>'
          },
          {
            id: 'link-2',
            title: 'Another panel',
            linkLabel: 'Learn more',
            linkHref: '#',
            content: '<p>Links are optional per item and remain separate from the expand/collapse interaction.</p>'
          },
          {
            id: 'link-3',
            title: 'Panel without link',
            content: '<p>This row has no extra link and behaves like a regular accordion item.</p>'
          }
        ]
      })
    )
};

export const Sizes: Story = {
  render: () => {
    const stack = document.createElement('div');
    stack.style.cssText = 'display: grid; gap: 28px;';

    const configs: Array<{ heading: string; size: 'sm' | 'md' | 'lg' }> = [
      { heading: 'Small Size', size: 'sm' },
      { heading: 'Medium Size (Default)', size: 'md' },
      { heading: 'Large Size', size: 'lg' }
    ];

    configs.forEach((config) => {
      const section = document.createElement('div');
      section.style.cssText = 'display: grid; gap: 12px;';

      const heading = document.createElement('div');
      heading.textContent = config.heading;
      heading.style.cssText = 'font-size: 14px; font-weight: 700; color: #ffffff;';

      section.appendChild(heading);
      section.appendChild(
        createAccordion({
          size: config.size,
          type: 'single',
          items: [
            { id: `${config.size}-1`, title: `${config.heading.replace(' (Default)', '')} header`, content: '<p>Short supporting text for the first section.</p>' },
            { id: `${config.size}-2`, title: `Another ${config.size === 'md' ? 'medium' : config.size} header`, content: '<p>Second section content showing how spacing changes with size.</p>' }
          ]
        })
      );

      stack.appendChild(section);
    });

    return createPanel(stack);
  }
};

export const ComplexContent: Story = {
  render: () =>
    createPanel(
      createAccordion({
        type: 'multiple',
        defaultValues: ['rich-content'],
        items: [
          {
            id: 'rich-content',
            title: 'Rich content example',
            content:
              '<p>This is a detailed content example that supports richer layout blocks inside the panel.</p><p>You can place paragraphs, helper text, lists, and supporting UI within the expanded area.</p>'
          },
          {
            id: 'list-content',
            title: 'List content',
            content:
              '<ul><li>First item for a compact checklist</li><li>Second item for a related explanation</li><li>Third item showing stacked rich content</li></ul>'
          }
        ]
      })
    )
};
